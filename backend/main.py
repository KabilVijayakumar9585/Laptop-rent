from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload
from datetime import datetime, timezone

from database import engine, get_db, Base
from models import Laptop, Rental
from schemas import LaptopOut, RentIn, RentalOut

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Laptop Rental API")

# CORS - allow React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================== LAPTOP ENDPOINTS ====================

@app.get("/api/laptops", response_model=list[LaptopOut])
def list_laptops(available: bool | None = None, db: Session = Depends(get_db)):
    query = db.query(Laptop).options(joinedload(Laptop.rentals))
    if available is not None:
        query = query.filter(Laptop.is_available == available)
    laptops = query.order_by(Laptop.id).all()

    # Attach current_renter to each laptop from its active rental
    result = []
    for laptop in laptops:
        laptop_dict = LaptopOut.model_validate(laptop).model_dump()
        active_rental = next((r for r in laptop.rentals if r.returned_at is None), None)
        laptop_dict["current_renter"] = active_rental.renter_name if active_rental else None
        result.append(laptop_dict)
    return result


@app.get("/api/laptops/{laptop_id}", response_model=LaptopOut)
def get_laptop(laptop_id: int, db: Session = Depends(get_db)):
    laptop = db.query(Laptop).options(joinedload(Laptop.rentals)).filter(Laptop.id == laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    laptop_dict = LaptopOut.model_validate(laptop).model_dump()
    active_rental = next((r for r in laptop.rentals if r.returned_at is None), None)
    laptop_dict["current_renter"] = active_rental.renter_name if active_rental else None
    return laptop_dict


# ==================== RENTAL ENDPOINTS ====================

@app.post("/api/rentals", response_model=RentalOut, status_code=201)
def rent_laptop(body: RentIn, db: Session = Depends(get_db)):
    # Check laptop exists and is available
    laptop = db.query(Laptop).filter(Laptop.id == body.laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    if not laptop.is_available:
        raise HTTPException(status_code=400, detail="Laptop is already rented out")
    if body.rental_days < 1:
        raise HTTPException(status_code=400, detail="Rental days must be at least 1")

    # Mark laptop as unavailable
    laptop.is_available = False

    total = laptop.price_per_day * body.rental_days

    # Create rental record
    rental = Rental(
        laptop_id=body.laptop_id,
        renter_name=body.renter_name,
        renter_email=body.renter_email,
        renter_phone=body.renter_phone,
        renter_address=body.renter_address,
        rental_days=body.rental_days,
        total_price=total,
    )
    db.add(rental)
    db.commit()
    db.refresh(rental)
    return rental


@app.put("/api/rentals/{rental_id}/return", response_model=RentalOut)
def return_laptop(rental_id: int, db: Session = Depends(get_db)):
    rental = db.query(Rental).filter(Rental.id == rental_id).first()
    if not rental:
        raise HTTPException(status_code=404, detail="Rental not found")
    if rental.returned_at is not None:
        raise HTTPException(status_code=400, detail="Laptop already returned")

    # Set return timestamp
    rental.returned_at = datetime.now(timezone.utc)

    # Mark laptop as available again
    laptop = db.query(Laptop).filter(Laptop.id == rental.laptop_id).first()
    laptop.is_available = True

    db.commit()
    db.refresh(rental)
    return rental


@app.get("/api/rentals", response_model=list[RentalOut])
def list_rentals(active_only: bool = False, db: Session = Depends(get_db)):
    query = db.query(Rental).options(joinedload(Rental.laptop))
    if active_only:
        query = query.filter(Rental.returned_at.is_(None))
    return query.order_by(Rental.rented_at.desc()).all()
