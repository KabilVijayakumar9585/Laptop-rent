from pydantic import BaseModel
from datetime import datetime


# ---- Laptop Schemas ----
class LaptopOut(BaseModel):
    id: int
    brand: str
    model: str
    processor: str
    ram_gb: int
    storage: str
    price_per_day: int
    image_url: str | None
    is_available: bool
    created_at: datetime
    current_renter: str | None = None

    class Config:
        from_attributes = True


# ---- Rental Schemas ----
class RentIn(BaseModel):
    laptop_id: int
    renter_name: str
    renter_email: str
    renter_phone: str
    renter_address: str
    rental_days: int


class RentalOut(BaseModel):
    id: int
    laptop_id: int
    renter_name: str
    renter_email: str
    renter_phone: str
    renter_address: str
    rental_days: int
    total_price: int
    rented_at: datetime
    returned_at: datetime | None
    laptop: LaptopOut | None = None

    class Config:
        from_attributes = True
