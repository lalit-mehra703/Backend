class Person{
    constructor(name,age){
        console.log('Person class constructor');
        this.name = name;
        this.age = age ;
    }
    talk(){
        console.log(`hi , i am ${this.name}`)
    }
}

class Student extends Person{
    constructor(name,age,marks){
        console.log('Student class constructor');
        super(name,age);
        this.marks = marks;
    }
}

class Teacher extends Person{
    constructor(name,age,subject){
        super(name,age);
        this.subject = subject;
    }
}

let stu1 = new Student('lucky',34,100);
console.log(stu1.talk());