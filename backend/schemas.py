from pydantic import (
    BaseModel,
    EmailStr,
    field_validator
)

from datetime import date
import re

# =========================
# USER SIGNUP SCHEMA
# =========================

class UserSignup(BaseModel):

    full_name: str
    email: EmailStr
    mobile: str
    password: str
    gender: str
    dob: date

    # =========================
    # MOBILE VALIDATION
    # =========================

    @field_validator("mobile")
    def validate_mobile(cls, value):

        pattern = r'^[6-9]\d{9}$'

        if not re.match(pattern, value):

            raise ValueError(
                "Mobile must start from 6-9 and contain exactly 10 digits"
            )

        return value

    # =========================
    # PASSWORD VALIDATION
    # =========================

    @field_validator("password")
    def validate_password(cls, value):

        if len(value) < 6:

            raise ValueError(
                "Password must contain at least 6 characters"
            )

        return value

# =========================
# USER LOGIN SCHEMA
# =========================

class UserLogin(BaseModel):

    email: EmailStr
    password: str

# =========================
# FORGOT PASSWORD SCHEMA
# =========================

class ForgotPassword(BaseModel):

    email: EmailStr

# =========================
# RESET PASSWORD SCHEMA
# =========================

class ResetPassword(BaseModel):

    token: str
    new_password: str

    @field_validator("new_password")
    def validate_password(cls, value):

        if len(value) < 6:

            raise ValueError(
                "Password must contain at least 6 characters"
            )

        return value

# =========================
# TOKEN RESPONSE
# =========================

class Token(BaseModel):

    access_token: str
    token_type: str

# =========================
# EMPLOYEE CREATE SCHEMA
# =========================

class EmployeeCreate(BaseModel):

    name: str
    email: EmailStr
    mobile: str
    dob: date
    age: int
    department: str
    designation: str
    salary: float
    joining_date: date
    status: str
    address: str
    skills: str

    # =========================
    # MOBILE VALIDATION
    # =========================

    @field_validator("mobile")
    def validate_mobile(cls, value):

        pattern = r'^[6-9]\d{9}$'

        if not re.match(pattern, value):

            raise ValueError(
                "Mobile must start from 6-9 and contain exactly 10 digits"
            )

        return value

    # =========================
    # AGE VALIDATION
    # =========================

    @field_validator("age")
    def validate_age(cls, value):

        if value < 18:

            raise ValueError(
                "Minimum age must be 18"
            )

        return value

    # =========================
    # SALARY VALIDATION
    # =========================

    @field_validator("salary")
    def validate_salary(cls, value):

        if value <= 0:

            raise ValueError(
                "Salary must be greater than 0"
            )

        return value

    # =========================
    # STATUS VALIDATION
    # =========================

    @field_validator("status")
    def validate_status(cls, value):

        allowed_status = [
            "Active",
            "Inactive"
        ]

        if value not in allowed_status:

            raise ValueError(
                "Status must be Active or Inactive"
            )

        return value

# =========================
# EMPLOYEE RESPONSE SCHEMA
# =========================

class EmployeeResponse(EmployeeCreate):

    id: int

    class Config:

        from_attributes = True