//Task1
let employeeAge = prompt("Enter your age");
let employeeId = confirm("Is your employee ID available?");
let attendancePercentage = prompt("Enter your attendance percentage");
if (employeeAge >= 18) {
    if (employeeId){
        if (attendancePercentage >= 75){
            console.log("Access Granted");
        }else{
            console.log("Access Denied","(Your Attendance percentage is not enough)");
        }
    }else{
        console.log("Access Denied","(Your employeeID is not available)");
    }
}else{
    console.log("Access Denied","(Your age is not enough)");
}

//Task2
let marks = prompt("Enter your marks")
if (marks >= 90 && marks <= 100) {
    console.log("Grade A+");
}
else if (marks >= 80 && marks <= 89){
    console.log("Grade A");
}
else if (marks >= 70 && marks <= 79){
    console.log("Grade B");
}
else if (marks >= 60 && marks <= 69){
    console.log("Grade C");
}
else if (marks < 60) {
    console.log("Fail");
}
else{
    console.log("Enter valid marks");
}

//Task3
let balance = 5000
let withdraw = 3000
let remainigBalance = balance - withdraw
if (withdraw <= balance && withdraw %100 == 0) {
    console.log("Transaction Successful");
    console.log("Remaining Balance :",remainigBalance);
}
else{
    console.log("Transaction Failed");
}

//Task4
let menuChoice = 4
switch (menuChoice) {
    case 1: console.log("You ordered Pizza");
        break;
    case 2: console.log("You ordered Burger");
        break;
    case 3: console.log("You ordered Shawarma");
        break;
    case 4: console.log("You ordered Biryani");
        break;
    case 5: console.log("You ordered Juice");
        break;
    default: console.log("Check your choice");
}

//Task5
let purchase = prompt("Enter your purchase amount")
if (purchase > 5000) {
    let discount = (purchase * 20)/100
    let finalPrice = purchase - discount
    console.log("Premium user");
    console.log("20% Discount");
    console.log("Original price :",purchase);
    console.log("Discount :",discount);
    console.log("Final price :",finalPrice);
}
else{
    let discount = (purchase * 10)/100
    let finalPrice = purchase - discount
    console.log("Normal user");
    console.log("10% Discount");
    console.log("Original price :",purchase);
    console.log("Discount :",discount);
    console.log("Final price :",finalPrice);
}

//Task6
for (let day = 1; day <= 30; day++){
    console.log("Day",day," Present");  
}

//Task7
for (let b = 2; b <= 100; b++) {
    if (b%2 == 0){
        console.log(b);
    }
}

//Task8
let mobileNumber = prompt("Enter your Mobile Number")
if(mobileNumber.length == 10 && (mobileNumber.startsWith("6")|| mobileNumber.startsWith("7") || 
   mobileNumber.startsWith("8") || mobileNumber.startsWith("9") )){
    console.log("Valid Mobile Number");
}
else{
    console.log("Invalid Mobile Number");
}

//Task9
let cart = ["Milk","Bread","Egg","Rice","Oil"]
console.log("First Item :",cart[0]);
console.log("Last Item :",cart[cart.length-1]);
console.log("Total Items :",cart);

// //Task10
let employee = {
    name : "Rakesh",
    salary : 30000,
    department : "Software Development",
    experience : "Fresher"
}
console.log("Employee Name :",employee.name);
console.log("Department :",employee.department);
console.log("Experience :",employee.experience);

//Task11
let name = "Naveen"
let id = 1045
let department = "Development"
console.log("Welcome",name);
console.log("Your Employee ID is","EMP"+id);
console.log("Department :",department);

//Task12
let userName = prompt("Enter your Name")
let age = prompt("Enter your age")
let acceptance = confirm("Do you accept Terms?")
if (acceptance) {
    alert("Registered Successfully")
}
else{
    alert("Accept Terms")
}

//Task13
let salary = 35000
let increment = (salary * 15)/100
let newSalary = salary + increment
console.log("Old Salary :",salary);
console.log("Increment Amount :",increment);
console.log("New Salary :",newSalary);

//Task14
let burger = 150
let pizza = 300
let juice = 80
let subTotal = burger + pizza + juice
let gst = (subTotal * 18)/100
let grandTotal = subTotal + gst
console.log("Sub Total :",subTotal);
console.log("GST 18% :",gst);
console.log("Grand Total :",grandTotal);

//Task15
let employeesAttendance = {
    Rahul: "Present",
    Arun: "Absent",
    Kamal: "Present",
    Priya: "Present",
    Divya: "Absent"
}
let totalPresent = 0
let totalAbsent = 0
console.log("Present Employees :");
for (let employee in employeesAttendance) {
    if (employeesAttendance[employee] == "Present") {
        console.log(employee);
        totalPresent++
    }
}
console.log("Absent Employees :");
for (let employee in employeesAttendance) {
    if (employeesAttendance[employee] == "Absent"){
        console.log(employee);
        totalAbsent++
    }
}
console.log("Total Present :",totalPresent);
console.log("Total Absent :",totalAbsent);

//Mini Project
let employees = []
let count = 0
let choice
let found
do {
    console.log("Employee Management System");
    console.log("1. Add Employee");
    console.log("2. View Employees");
    console.log("3. Search Employee");
    console.log("4. Salary with Bonus");
    console.log("5. Experience Level");
    console.log("6. Delete Employee");
    console.log("7. Exit");
    choice = Number(prompt("Enter your choice"));
    switch(choice){
        case 1:
            employees[count] = {
                id : Number(prompt("Enter Employee ID")),
                name : prompt("Enter Employee Name"),
                department : prompt("Enter Department"),
                salary : Number(prompt("Enter Salary")),
                experience : Number(prompt("Enter Experience"))
            };
            count++;
            console.log("Employee Added Successfully");
            break;
        case 2:
            if(count == 0){
                console.log("No Employees Available");
            }
            else{
                for(let i=0;i<count;i++){
                    console.log("ID : ",employees[i].id);
                    console.log("Name : ",employees[i].name);
                    console.log("Department : ",employees[i].department);
                    console.log("Salary : ",employees[i].salary);
                    console.log("Experience : ",employees[i].experience);
                }
            }
            break;
        case 3:
            let searchId = Number(prompt("Enter Employee ID"));
            found = 0;
            for(let i=0;i<count;i++){
                if(employees[i].id == searchId){
                    console.log("Employee Found");
                    console.log("Name : ",employees[i].name);
                    console.log("Department : ",employees[i].department);
                    found = 1;
                    break;
                }
            }
            if(found == 0){
                console.log("Employee Not Found");
            }
            break;
        case 4:
            let bonusId = Number(prompt("Enter Employee ID"));
            found = 0;
            for(let i=0;i<count;i++){
                if(employees[i].id == bonusId){
                    let bonus = employees[i].salary * 10 / 100;
                    let total = employees[i].salary + bonus;
                    console.log("Salary : ",employees[i].salary);
                    console.log("Bonus : ",bonus);
                    console.log("Total Salary : ",total);
                    found = 1;
                    break;
                }
            }
            if(found == 0){
                console.log("Employee Not Found");
            }
            break;
        case 5:
            let expId = Number(prompt("Enter Employee ID"));
            found = 0;
            for(let i=0;i<count;i++){
                if(employees[i].id == expId){
                    if(employees[i].experience < 2){
                        console.log("Fresher");
                    }
                    else if(employees[i].experience <= 5){
                        console.log("Mid Level");
                    }
                    else{
                        console.log("Senior");
                    }
                    found = 1;
                    break;
                }
            }
            if(found == 0){
                console.log("Employee Not Found");
            }
            break;
        case 6:
            let deleteId = Number(prompt("Enter Employee ID"));
            found = 0;
            for(let i=0;i<count;i++){
                if(employees[i].id == deleteId){
                    for(let j=i;j<count-1;j++){
                        employees[j] = employees[j+1];
                    }
                    count--;
                    console.log("Employee Deleted Successfully");
                    found = 1;
                    break;
                }
            }
            if(found == 0){
                console.log("Employee Not Found");
            }
            break;
        case 7:
            console.log("Thank You");
            break;
            default:
                console.log("Invalid Choice");
            }
        }while(choice != 7);


