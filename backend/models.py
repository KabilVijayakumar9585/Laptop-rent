from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from database import Base


class Laptop(Base):
    __tablename__ = "laptops"

    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String(100), nullable=False)
    model = Column(String(100), nullable=False)
    processor = Column(String(100), nullable=False)
    ram_gb = Column(Integer, nullable=False)
    storage = Column(String(50), nullable=False)
    price_per_day = Column(Integer, nullable=False, default=500)
    image_url = Column(String(300), nullable=True)
    is_available = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    rentals = relationship("Rental", back_populates="laptop")


class Rental(Base):
    __tablename__ = "rentals"

    id = Column(Integer, primary_key=True, index=True)
    laptop_id = Column(Integer, ForeignKey("laptops.id"), nullable=False)
    renter_name = Column(String(200), nullable=False)
    renter_email = Column(String(200), nullable=False)
    renter_phone = Column(String(20), nullable=False)
    renter_address = Column(String(500), nullable=False)
    rental_days = Column(Integer, nullable=False, default=1)
    total_price = Column(Integer, nullable=False, default=0)
    rented_at = Column(DateTime(timezone=True), server_default=func.now())
    returned_at = Column(DateTime(timezone=True), nullable=True)

    laptop = relationship("Laptop", back_populates="rentals")
