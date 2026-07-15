from database import engine, SessionLocal, Base
from models import Laptop

# Create tables
Base.metadata.create_all(bind=engine)

db = SessionLocal()

# Check if data already seeded
if db.query(Laptop).count() > 0:
    print("Laptops already seeded. Skipping.")
    db.close()
    exit()

laptops = [
    Laptop(brand="Dell", model="XPS 15", processor="Intel i7-12700H", ram_gb=16, storage="512GB SSD", price_per_day=1200, image_url="https://picsum.photos/seed/dell/400/300", is_available=True),
    Laptop(brand="Apple", model="MacBook Pro 14", processor="Apple M3 Pro", ram_gb=18, storage="512GB SSD", price_per_day=1800, image_url="https://picsum.photos/seed/macbook/400/300", is_available=True),
    Laptop(brand="Lenovo", model="ThinkPad T14", processor="Intel i7-1365U", ram_gb=16, storage="256GB SSD", price_per_day=900, image_url="https://picsum.photos/seed/lenovo/400/300", is_available=True),
    Laptop(brand="HP", model="Spectre x360", processor="Intel i7-1355U", ram_gb=16, storage="1TB SSD", price_per_day=1100, image_url="https://picsum.photos/seed/hp/400/300", is_available=True),
    Laptop(brand="ASUS", model="ROG Zephyrus G14", processor="AMD Ryzen 9 7940HS", ram_gb=32, storage="1TB SSD", price_per_day=1500, image_url="https://picsum.photos/seed/asus/400/300", is_available=True),
    Laptop(brand="Acer", model="Swift 5", processor="Intel i5-1335U", ram_gb=8, storage="256GB SSD", price_per_day=600, image_url="https://picsum.photos/seed/acer/400/300", is_available=True),
    Laptop(brand="Microsoft", model="Surface Laptop 5", processor="Intel i7-1255U", ram_gb=16, storage="512GB SSD", price_per_day=1000, image_url="https://picsum.photos/seed/surface/400/300", is_available=True),
    Laptop(brand="Dell", model="Inspiron 16", processor="Intel i5-1335U", ram_gb=8, storage="512GB SSD", price_per_day=700, image_url="https://picsum.photos/seed/inspiron/400/300", is_available=True),
    Laptop(brand="Razer", model="Blade 15", processor="Intel i9-13900H", ram_gb=32, storage="1TB SSD", price_per_day=2000, image_url="https://picsum.photos/seed/razer/400/300", is_available=True),
    Laptop(brand="Samsung", model="Galaxy Book3", processor="Intel i7-1360P", ram_gb=16, storage="512GB SSD", price_per_day=950, image_url="https://picsum.photos/seed/samsung/400/300", is_available=True),
]

db.add_all(laptops)
db.commit()
db.close()
print(f"Seeded {len(laptops)} laptops successfully!")
