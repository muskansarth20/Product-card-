import React from "react";
import "./App.css";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}`;
  }
}

// Student Class (Inheritance)
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  // Method Overriding
  getDetails() {
    return `${this.name} is a Student studying ${this.course}`;
  }
}

// Teacher Class (Inheritance)
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  // Method Overriding
  getDetails() {
    return `${this.name} is a Teacher of ${this.subject}`;
  }
}

function App() {
  // Polymorphism
  const people = [
    new Person("Amit", 30),
    new Student("Riya", 20, "Computer Science"),
    new Teacher("Sharma Sir", 45, "Mathematics"),
  ];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      <div className="card-container">
        {people.map((person, index) => (
          <div key={index} className="card">
            <p>{person.getDetails()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
