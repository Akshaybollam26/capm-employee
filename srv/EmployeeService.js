const cds = require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(function(){
    const{ EmployeeSet }= this.entities;
    this.before(['CREATE'], EmployeeSet, req=>{
        if (req.data.salaryAmount>=50000 && req.data.Currency_code=="USD"){
            req.error(400, "Employee's salary must be less than 50000 USD");
        }
        else{
            req.info("Create Operation Successful")
        }
    })
    this.before(['UPDATE'],EmployeeSet, req=>{
        if (req.data.nameFirst || req.data.loginName){
            req.error(400, 'Operation not allowed');
        }
        else{
            req.info("Update operation successful");
        }
    })
    this.before(['DELETE'], EmployeeSet, async (req) => {
        const { ID } = req.data;
        const employee = await SELECT.one.from(EmployeeSet).where({ ID });
        const { nameFirst } = employee;
        if (nameFirst && nameFirst[0] === "S") {
            req.error(400, "Deletion cannot be done");
        } else {
            req.info("Deletion successful");
        }
    });

})

