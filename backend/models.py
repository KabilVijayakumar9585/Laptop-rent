from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text, Float, func
from sqlalchemy.orm import relationship
from database import Base


class Laptop(Base):
    __tablename__ = "laptops"

    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String(100), nullable=False)
    model = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False, default="General")
    processor = Column(String(200), nullable=False)
    ram_gb = Column(Integer, nullable=False)
    storage = Column(String(100), nullable=False)
    display = Column(String(100), nullable=True)
    graphics = Column(String(100), nullable=True)
    weight_kg = Column(Float, nullable=True)
    os = Column(String(50), nullable=True)
    price_per_day = Column(Integer, nullable=False, default=500)
    image_url = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    is_available = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    rentals = relationship("Rental", back_populates="laptop")


class Rental(Base):
    __tablename__ = "rentals"

    id = Column(Integer, primary_key=True, index=True)
    laptop_id = Column(Integer, ForeignKey("laptops.id"), nullable=False)
    customer_name = Column(String(200), nullable=False)
    email = Column(String(200), nullable=False)
    phone = Column(String(20), nullable=False)
    id_proof = Column(String(100), nullable=False)
    id_proof_number = Column(String(50), nullable=False)
    purpose = Column(String(200), nullable=False)
    organization = Column(String(200), nullable=True)
    ip_address = Column(String(45), nullable=True)
    location = Column(String(200), nullable=True)
    rental_date = Column(DateTime(timezone=True), nullable=False)
    rental_days = Column(Integer, nullable=False, default=1)
    return_date = Column(DateTime(timezone=True), nullable=True)
    total_amount = Column(Integer, nullable=False, default=0)
    status = Column(String(20), nullable=False, default="active")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    laptop = relationship("Laptop", back_populates="rentals")
