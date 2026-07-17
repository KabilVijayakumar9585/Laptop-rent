from fastapi import FastAPI, Depends, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from datetime import datetime, timezone, date

from database import engine, get_db, Base
from models import Laptop, Rental
from schemas import LaptopOut, LaptopCreate, LaptopUpdate, RentIn, RentalOut

Base.metadata.create_all(bind=engine)

app = FastAPI(title="LaptopRent Pro API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_client_info(request: Request):
    ip = request.client.host if request.client else "unknown"
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        ip = forwarded.split(",")[0].strip()
    # Simple location via ip-api (free, no key needed)
    loc = f"IP: {ip}"
    return ip, loc


# ==================== LAPTOP CRUD ====================

@app.get("/api/laptops", response_model=list[LaptopOut])
def list_laptops(
    search: str | None = None,
    brand: str | None = None,
    category: str | None = None,
    price_min: int | None = None,
    price_max: int | None = None,
    available: bool | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Laptop)
    if search:
        term = f"%{search}%"
        query = query.filter(Laptop.brand.ilike(term) | Laptop.model.ilike(term))
    if brand:
        query = query.filter(Laptop.brand.ilike(brand))
    if category:
        query = query.filter(Laptop.category == category)
    if price_min is not None:
        query = query.filter(Laptop.price_per_day >= price_min)
    if price_max is not None:
        query = query.filter(Laptop.price_per_day <= price_max)
    if available is not None:
        query = query.filter(Laptop.is_available == available)
    return query.order_by(Laptop.id).all()


@app.get("/api/laptops/{laptop_id}", response_model=LaptopOut)
def get_laptop(laptop_id: int, db: Session = Depends(get_db)):
    laptop = db.query(Laptop).filter(Laptop.id == laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    return laptop


@app.post("/api/laptops", response_model=LaptopOut, status_code=201)
def create_laptop(body: LaptopCreate, db: Session = Depends(get_db)):
    laptop = Laptop(**body.model_dump())
    db.add(laptop)
    db.commit()
    db.refresh(laptop)
    return laptop


@app.put("/api/laptops/{laptop_id}", response_model=LaptopOut)
def update_laptop(laptop_id: int, body: LaptopUpdate, db: Session = Depends(get_db)):
    laptop = db.query(Laptop).filter(Laptop.id == laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    for key, val in body.model_dump(exclude_unset=True).items():
        setattr(laptop, key, val)
    db.commit()
    db.refresh(laptop)
    return laptop


@app.delete("/api/laptops/{laptop_id}", status_code=204)
def delete_laptop(laptop_id: int, db: Session = Depends(get_db)):
    laptop = db.query(Laptop).filter(Laptop.id == laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    db.delete(laptop)
    db.commit()


# ==================== RENTALS ====================

@app.post("/api/rent", response_model=RentalOut, status_code=201)
def rent_laptop(body: RentIn, request: Request, db: Session = Depends(get_db)):
    laptop = db.query(Laptop).filter(Laptop.id == body.laptop_id).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found")
    if not laptop.is_available:
        raise HTTPException(status_code=400, detail="Laptop is already rented")

    ip, loc = get_client_info(request)
    laptop.is_available = False
    total = laptop.price_per_day * body.rental_days

    rental = Rental(
        laptop_id=body.laptop_id,
        customer_name=body.customer_name,
        email=body.email,
        phone=body.phone,
        id_proof=body.id_proof,
        id_proof_number=body.id_proof_number,
        purpose=body.purpose,
        organization=body.organization,
        ip_address=ip,
        location=loc,
        rental_date=datetime.combine(body.rental_date, datetime.min.time()),
        rental_days=body.rental_days,
        total_amount=total,
        status="active",
    )
    db.add(rental)
    db.commit()
    db.refresh(rental)
    return rental


@app.put("/api/return/{rental_id}", response_model=RentalOut)
def return_laptop(rental_id: int, db: Session = Depends(get_db)):
    rental = db.query(Rental).filter(Rental.id == rental_id).first()
    if not rental:
        raise HTTPException(status_code=404, detail="Rental not found")
    if rental.status == "returned":
        raise HTTPException(status_code=400, detail="Laptop already returned")

    rental.status = "returned"
    rental.return_date = datetime.now(timezone.utc)

    laptop = db.query(Laptop).filter(Laptop.id == rental.laptop_id).first()
    laptop.is_available = True

    db.commit()
    db.refresh(rental)
    return rental


@app.get("/api/rentals", response_model=list[RentalOut])
def list_rentals(
    status: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Rental).options(joinedload(Rental.laptop))
    if status:
        query = query.filter(Rental.status == status)
    return query.order_by(Rental.created_at.desc()).all()


# ==================== DASHBOARD ====================

@app.get("/api/dashboard")
def dashboard(db: Session = Depends(get_db)):
    total = db.query(Laptop).count()
    available = db.query(Laptop).filter(Laptop.is_available == True).count()
    rented = total - available
    revenue_result = db.query(func.sum(Rental.total_amount)).scalar()
    revenue = int(revenue_result) if revenue_result else 0
    recent = (
        db.query(Rental)
        .options(joinedload(Rental.laptop))
        .order_by(Rental.created_at.desc())
        .limit(5)
        .all()
    )
    return {
        "total_laptops": total,
        "available_laptops": available,
        "rented_laptops": rented,
        "total_revenue": revenue,
        "recent_rentals": [RentalOut.model_validate(r).model_dump() for r in recent],
    }
