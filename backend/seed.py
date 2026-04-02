from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models
import uuid

def seed_data():
    db = SessionLocal()
    
    # Create tables
    models.Base.metadata.create_all(bind=engine)

    # 1. Create Admin User
    admin = models.User(
        id=str(uuid.uuid4()),
        email="admin@crm.com",
        hashed_password="hashed_password_here", # Simple placeholder
        full_name="Alexander Pierce",
        role=models.RoleEnum.ADMIN
    )
    db.add(admin)

    # 2. Create Customers
    c1 = models.Customer(id=str(uuid.uuid4()), name="Ava Montgomery", email="ava@technova.com", company="TechNova Solutions")
    c2 = models.Customer(id=str(uuid.uuid4()), name="Lucas Thorne", email="lucas@cyberdyn.co", company="CyberDyn Corp")
    db.add_all([c1, c2])
    db.commit()

    # 3. Create Leads
    l1 = models.Lead(
        id=str(uuid.uuid4()),
        customer_id=c1.id,
        status=models.LeadStatusEnum.QUALIFIED,
        source="LinkedIn",
        ai_score=92.5
    )
    l2 = models.Lead(
        id=str(uuid.uuid4()),
        customer_id=c2.id,
        status=models.LeadStatusEnum.CONTACTED,
        source="Web Form",
        ai_score=78.0
    )
    db.add_all([l1, l2])

    # 4. Create Tasks
    t1 = models.Task(id=str(uuid.uuid4()), title="Follow up with TechNova", description="Discuss the Q4 quote", assigned_to=admin.id)
    t2 = models.Task(id=str(uuid.uuid4()), title="Update CRM Docs", description="Add new field documentation", assigned_to=admin.id)
    db.add_all([t1, t2])

    # 5. Create Campaigns
    cm1 = models.Campaign(id=str(uuid.uuid4()), name="Holiday Blitz 2024", budget=15000.0)
    cm2 = models.Campaign(id=str(uuid.uuid4()), name="Tech Webinar", budget=4200.0)
    db.add_all([cm1, cm2])

    db.commit()
    
    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_data()
