from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Enum, Text
from sqlalchemy.orm import relationship
import enum
import datetime
from database import Base
import uuid

def generate_uuid():
    return str(uuid.uuid4())

class RoleEnum(str, enum.Enum):
    ADMIN = "ADMIN"
    MANAGER = "MANAGER"
    EMPLOYEE = "EMPLOYEE"

class LeadStatusEnum(str, enum.Enum):
    NEW = "NEW"
    CONTACTED = "CONTACTED"
    QUALIFIED = "QUALIFIED"
    LOST = "LOST"

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    role = Column(Enum(RoleEnum), default=RoleEnum.EMPLOYEE)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    leads = relationship("Lead", back_populates="assignee")
    tasks = relationship("Task", back_populates="assignee")

class Customer(Base):
    __tablename__ = "customers"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    phone = Column(String, nullable=True)
    company = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationship to leads
    leads = relationship("Lead", back_populates="customer")

class Lead(Base):
    __tablename__ = "leads"

    id = Column(String, primary_key=True, default=generate_uuid)
    customer_id = Column(String, ForeignKey("customers.id"))
    assigned_to = Column(String, ForeignKey("users.id"), nullable=True)
    status = Column(Enum(LeadStatusEnum), default=LeadStatusEnum.NEW)
    source = Column(String, nullable=True)
    ai_score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    customer = relationship("Customer", back_populates="leads")
    assignee = relationship("User", back_populates="leads")
    sales = relationship("Sale", back_populates="lead")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String)
    description = Column(Text, nullable=True)
    assigned_to = Column(String, ForeignKey("users.id"))
    due_date = Column(DateTime, nullable=True)
    status = Column(String, default="PENDING")

    assignee = relationship("User", back_populates="tasks")

class Sale(Base):
    __tablename__ = "sales"

    id = Column(String, primary_key=True, default=generate_uuid)
    lead_id = Column(String, ForeignKey("leads.id"))
    amount = Column(Float)
    closed_date = Column(DateTime, default=datetime.datetime.utcnow)
    ai_predicted_value = Column(Float, nullable=True)

    lead = relationship("Lead", back_populates="sales")

class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String)
    budget = Column(Float)
    status = Column(String, default="ACTIVE")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
