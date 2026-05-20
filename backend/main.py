from fastapi import (
    FastAPI,
    Depends,
    HTTPException
)
from fastapi.middleware.cors import (
    CORSMiddleware
)

from sqlalchemy.orm import Session
from datetime import datetime, timedelta

from database import (
    engine,
    Base,
    SessionLocal
)

import models
import schemas
import auth
from auth import hash_password

# =========================
# CREATE TABLES
# =========================

Base.metadata.create_all(
    bind=engine
)

# =========================
# FASTAPI APP
# =========================

app = FastAPI()

# =========================
# CORS
# =========================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

# =========================
# DATABASE CONNECTION
# =========================

def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()

# =========================
# ROOT API
# =========================

@app.get("/")

def root():

    return {

        "message":
        "API Running Successfully"
    }

# =========================
# SIGNUP
# =========================

@app.post("/signup")

def signup(

    user: schemas.UserSignup,

    db: Session = Depends(get_db)
):

    existing_user = db.query(

        models.User

    ).filter(

        models.User.email ==
        user.email

    ).first()

    if existing_user:

        raise HTTPException(

            status_code=400,

            detail=
            "Email already registered"
        )

    hashed_password = auth.hash_password(

        user.password
    )

    new_user = models.User(

        full_name=user.full_name,

        email=user.email,

        mobile=user.mobile,

        password=hashed_password,

        gender=user.gender,

        dob=user.dob
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {

        "message":
        "User registered successfully"
    }

# =========================
# LOGIN
# =========================

@app.post("/login")

def login(

    user: schemas.UserLogin,

    db: Session = Depends(get_db)
):

    db_user = db.query(

        models.User

    ).filter(

        models.User.email ==
        user.email

    ).first()

    if not db_user:

        raise HTTPException(

            status_code=400,

            detail="Invalid email"
        )

    valid_password = auth.verify_password(

        user.password,

        db_user.password
    )

    if not valid_password:

        raise HTTPException(

            status_code=400,

            detail="Invalid password"
        )

    access_token = auth.create_access_token(

        data={
            "sub": db_user.email
        }
    )

    return {

        "access_token":
        access_token,

        "token_type":
        "bearer"
    }

# =========================
# FORGOT PASSWORD
# =========================

@app.post("/forgot-password")

def forgot_password(

    request: schemas.ForgotPassword,

    db: Session = Depends(get_db)
):

    db_user = db.query(

        models.User

    ).filter(

        models.User.email ==
        request.email

    ).first()

    if not db_user:

        raise HTTPException(

            status_code=400,

            detail=
            "Email not found"
        )

    reset_token = auth.create_access_token(

        data={"sub": db_user.email}
    )

    db_user.reset_token = reset_token

    db_user.reset_token_expiry = str(

        datetime.utcnow() +
        timedelta(hours=1)
    )

    db.commit()

    return {

        "message":
        "Password reset token generated successfully",

        "reset_token":
        reset_token
    }

# =========================
# RESET PASSWORD
# =========================

@app.post("/reset-password")

def reset_password(

    request: schemas.ResetPassword,

    db: Session = Depends(get_db)
):

    db_user = db.query(

        models.User

    ).filter(

        models.User.reset_token ==
        request.token

    ).first()

    if not db_user:

        raise HTTPException(

            status_code=400,

            detail=
            "Invalid reset token"
        )

    db_user.password = hash_password(

        request.new_password
    )

    db_user.reset_token = None

    db_user.reset_token_expiry = None

    db.commit()

    return {

        "message":
        "Password reset successfully"
    }

# =========================
# ADD EMPLOYEE
# =========================

@app.post("/employees")

def add_employee(

    employee:
    schemas.EmployeeCreate,

    db: Session = Depends(get_db)
):

    existing_email = db.query(

        models.Employee

    ).filter(

        models.Employee.email ==
        employee.email

    ).first()

    if existing_email:

        raise HTTPException(

            status_code=400,

            detail=
            "Email already exists"
        )

    existing_mobile = db.query(

        models.Employee

    ).filter(

        models.Employee.mobile ==
        employee.mobile

    ).first()

    if existing_mobile:

        raise HTTPException(

            status_code=400,

            detail=
            "Mobile already exists"
        )

    new_employee = models.Employee(

        name=employee.name,

        email=employee.email,

        mobile=employee.mobile,

        dob=employee.dob,

        age=employee.age,

        department=employee.department,

        designation=employee.designation,

        salary=employee.salary,

        joining_date=
        employee.joining_date,

        status=employee.status,

        address=employee.address,

        skills=employee.skills
    )

    db.add(new_employee)

    db.commit()

    db.refresh(new_employee)

    return {

        "message":
        "Employee added successfully"
    }

# =========================
# GET ALL EMPLOYEES
# =========================

@app.get("/employees")

def get_employees(

    db: Session = Depends(get_db)
):

    employees = db.query(

        models.Employee

    ).all()

    return employees

# =========================
# GET SINGLE EMPLOYEE
# =========================

@app.get("/employees/{employee_id}")

def get_employee(

    employee_id: int,

    db: Session = Depends(get_db)
):

    employee = db.query(

        models.Employee

    ).filter(

        models.Employee.id ==
        employee_id

    ).first()

    if not employee:

        raise HTTPException(

            status_code=404,

            detail=
            "Employee not found"
        )

    return employee

# =========================
# UPDATE EMPLOYEE
# =========================

@app.put("/employees/{employee_id}")

def update_employee(

    employee_id: int,

    updated_employee:
    schemas.EmployeeCreate,

    db: Session = Depends(get_db)
):

    employee = db.query(

        models.Employee

    ).filter(

        models.Employee.id ==
        employee_id

    ).first()

    if not employee:

        raise HTTPException(

            status_code=404,

            detail=
            "Employee not found"
        )

    employee.name = updated_employee.name

    employee.email = updated_employee.email

    employee.mobile = updated_employee.mobile

    employee.dob = updated_employee.dob

    employee.age = updated_employee.age

    employee.department = updated_employee.department

    employee.designation = updated_employee.designation

    employee.salary = updated_employee.salary

    employee.joining_date = updated_employee.joining_date

    employee.status = updated_employee.status

    employee.address = updated_employee.address

    employee.skills = updated_employee.skills

    db.commit()

    db.refresh(employee)

    return {

        "message":
        "Employee updated successfully"
    }

# =========================
# DELETE EMPLOYEE
# =========================

@app.delete("/employees/{employee_id}")

def delete_employee(

    employee_id: int,

    db: Session = Depends(get_db)
):

    employee = db.query(

        models.Employee

    ).filter(

        models.Employee.id ==
        employee_id

    ).first()

    if not employee:

        raise HTTPException(

            status_code=404,

            detail=
            "Employee not found"
        )

    db.delete(employee)

    db.commit()

    return {

        "message":
        "Employee deleted successfully"
    }
    

    # =========================
# DASHBOARD STATS
# =========================

@app.get("/dashboard-stats")

def dashboard_stats(

    db: Session = Depends(get_db)
):

    total_users = db.query(

        models.User

    ).count()

    total_employees = db.query(

        models.Employee

    ).count()

    return {

        "total_users":
        total_users,

        "total_employees":
        total_employees
    }