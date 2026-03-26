function Person(name,age){
    this.name = name;
    this.age = age;
    console.log(this);
}
Person.prototype.talk =function(){
    console.log(`Hi,i am ${this.name}`)
}

 let p1 =  new Person('lucky',23);
 let p2  = new Person('ldkd',34);
 console.log(p1);
 console.log(p2);
 p1.talk();
 p2.talk();
 
