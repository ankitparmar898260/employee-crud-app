from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Date
)

from database import Base

# =========================
# USER MODEL
# =========================

class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    full_name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(100),
        unique=True,
        nullable=False
    )

    mobile = Column(
        String(10),
        unique=True,
        nullable=False
    )

    password = Column(
        String(255),
        nullable=False
    )

    gender = Column(
        String(20),
        nullable=False
    )

    dob = Column(
        Date,
        nullable=False
    )

    reset_token = Column(
        String(255),
        nullable=True
    )

    reset_token_expiry = Column(
        String(255),
        nullable=True
    )

# =========================
# EMPLOYEE MODEL
# =========================

class Employee(Base):

    __tablename__ = "employees"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(100),
        unique=True,
        nullable=False
    )

    mobile = Column(
        String(10),
        unique=True,
        nullable=False
    )

    dob = Column(
        Date,
        nullable=False
    )

    age = Column(
        Integer,
        nullable=False
    )

    department = Column(
        String(100),
        nullable=False
    )

    designation = Column(
        String(100),
        nullable=False
    )

    salary = Column(
        Float,
        nullable=False
    )

    joining_date = Column(
        Date,
        nullable=False
    )

    status = Column(
        String(20),
        nullable=False,
        default="Active"
    )

    address = Column(
        String(255),
        nullable=False
    )

    skills = Column(
        String(255),
        nullable=False
    )