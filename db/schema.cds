using { cuid, sap.common.Currencies } from '@sap/cds/common';
using { ust.Akshay.Bollam.resuse as ust } from './common';

namespace ust.Akshay.Bollam.db;

entity Emp : cuid {
    nameFirst   : String(40);
    nameLast    : String(40);
    nameMiddle  : String(40);
    nameInitials: String(40);
    gender      : ust.gender;
    language    : String(1);
    phoneNumber : ust.phoneNumber;
    email       : ust.email;
    loginName   : String(12);
    Currency    : Association to Currencies;
    salaryAmount: Decimal(10,2);
    accountNumber: String(16);
    bankId      : String(8);
    bankName    : String(64);
}

// entity Emp : cuid, Currencies  {
    