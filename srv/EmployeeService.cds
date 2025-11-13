using { ust.Akshay.Bollam.db as db } from '../db/schema';

service EmployeeSet{
    entity EmployeeSet as projection on db.Emp;
}