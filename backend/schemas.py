from pydantic import BaseModel, Field
from datetime import datetime, date


# ---- Laptop Schemas ----
class LaptopCreate(BaseModel):
    brand: str
    model: str
    processor: str
    ram_gb: int
    storage: str
    price_per_day: int
    category: str = "General"
    display: str | None = None
    graphics: str | None = None
    weight_kg: float | None = None
    os: str | None = None
    image_url: str | None = None
    description: str | None = None


class LaptopUpdate(BaseModel):
    brand: str | None = None
    model: str | None = None
    processor: str | None = None
    ram_gb: int | None = None
    storage: str | None = None
    price_per_day: int | None = None
    category: str | None = None
    display: str | None = None
    graphics: str | None = None
    weight_kg: float | None = None
    os: str | None = None
    image_url: str | None = None
    description: str | None = None
    is_available: bool | None = None


class LaptopOut(BaseModel):
    id: int
    brand: str
    model: str
    category: str
    processor: str
    ram_gb: int
    storage: str
    display: str | None
    graphics: str | None
    weight_kg: float | None
    os: str | None
    price_per_day: int
    image_url: str | None
    description: str | None
    is_available: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Rental Schemas ----
class RentIn(BaseModel):
    laptop_id: int
    customer_name: str
    email: str
    phone: str
    id_proof: str
    id_proof_number: str
    purpose: str
    organization: str | None = None
    rental_date: date
    rental_days: int = Field(ge=1)


class RentalOut(BaseModel):
    id: int
    laptop_id: int
    customer_name: str
    email: str
    phone: str
    id_proof: str
    id_proof_number: str
    purpose: str
    organization: str | None
    ip_address: str | None
    location: str | None
    rental_date: datetime
    rental_days: int
    return_date: datetime | None
    total_amount: int
    status: str
    created_at: datetime
    laptop: LaptopOut | None = None

    class Config:
        from_attributes = True
