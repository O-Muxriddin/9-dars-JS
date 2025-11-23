// ======================================================
//                     1-masalla
// ======================================================
// const users = [     
//     {name: "Ali", age: 25},
//     {name: "Laylo", age: 22},
//     {name: "Vali", age: 28},
// ];
// users.forEach(user => {
//     console.log(user);
// });
// users.forEach(user => {
//     console.log(user.name + " - " + user.age + " yosh");
    
// });

// =======================================================
//                    2-masalla
// =======================================================
// const numbers = [1, 2, 3, 4, 5];
// let doubled = [];

// numbers.forEach(num => {
//   doubled.push(num * 2);
// });
// console.log(doubled);

// =======================================================
//                     3-masalla
// =======================================================
// const products = [
//   { name: 'Olma', price: 5000 },
//   { name: 'Nok', price: 8000 },
//   { name: 'Anor', price: 12000 }
// ];
// const newProducts = products.map(product => {
//   return {
//     name: product.name,
//     price: product.price * 1.2};
// });
// console.log(newProducts);

// =======================================================
//                      4-masalla
// =======================================================  
//   const students = [
//     { name: 'Ahror', grades: [85, 90, 78] },
//     { name: 'Nodira', grades: [92, 88, 95] }
//   ];
//   const result = students.map(student => ({
//     name: student.name,
//     grades: student.grades.join()
// }));
// console.log(result);

// =======================================================  
//                       5-masalla
// =======================================================

//  const people = [
//    { name: 'Ali', age: 18 },
//    { name: 'Bobur', age: 25 },
//    { name: 'Guli', age: 17 },
//    { name: 'Davron', age: 30 }
//  ];
//  const adults = people.filter(person => {
//     return person.age > 20;
//  });
//  console.log(adults);
 
// =======================================================
//                      6-masalla
// =======================================================

//   const inventory = [
//     { name: 'Laptop', sold: true },
//     { name: 'Telefon', sold: false },
//     { name: 'Monitor', sold: true },
//     { name: 'Sichqoncha', sold: false }
//   ];
//     const soldItems = inventory.filter(item => {
//         return item.sold === true;
//  });
//  console.log(soldItems);

// =========================================================
//                      7-masalla
// =========================================================

//   const users = [
//     { id: 1, name: 'Ali', email: 'ali@mail.com' },
//     { id: 2, name: 'Bobur', email: 'bobur@mail.com' },
//     { id: 3, name: 'Guli', email: 'guli@mail.com' }
//   ];
//     const searchEmail = 'bobur@mail.com';
//   const user = users.find(u => {
//         return u.email === searchEmail
//  });
// console.log(user);

// ======================================================
//                      8-masalla
// ======================================================

//   const products = [
//     { id: 101, name: 'Kitob', category: 'O\'qish' },
//     { id: 102, name: 'Daftar', category: 'Yozish' },
//     { id: 103, name: 'Qalam', category: 'Yozish' }
//   ];
//   const targetId = 102;
//    const product = products.find(p => {
//     return p.id === targetId
//  });
//  console.log(product);
 
// ======================================================
//                      9-masalla
// ======================================================

//   const scores = [85, 72, 68, 90, 75];
//   const passingGrade = 60;
//    const allPassed = scores.every(score => {
//     return score >= passingGrade
// });
// console.log(allPassed);
// 2-variant
// const scores = [85, 72, 68, 45, 75];  
//   const passingGrade = 45 < 60;
//    const allPassed = scores.every(score => {
//     return score <= passingGrade
// });
// console.log(allPassed);

// ======================================================
//                      10-masalla
// ======================================================

//   const items = [
//     { name: 'Kitob', stock: 5 },
//     { name: 'Qalam', stock: 0 },
//     { name: 'Daftar', stock: 3 }
//   ];
//   const inStock = items.every(item => {
//     item.stock >= 0 });
// let names =(" chunki Qalamning stock = 0")
// console.log(inStock +","+ names);

// =====================================================
//                      11-masalla
// =====================================================

// const students = [
//   { name: 'Ali', score: 75 },
//   { name: 'Bobur', score: 88 },
//   { name: 'Guli', score: 92 }
// ];
// const excellentScore = 90;

// const hasExcellent = students.some(student => student.score >= excellentScore);
// let str = (" chunki Guli 92 olgan");
// console.log(hasExcellent + "," + str);

// =====================================================
//                      12-masalla
// =====================================================

//   const responses = [
//     { id: 1, status: 'success' },
//     { id: 2, status: 'success' },
//     { id: 3, status: 'error' },
//     { id: 4, status: 'success' }
//   ];
//   const hasError = responses.some(response => response.status === 'error');
//  let str = (" chunki biron xato mavjud")
//  console.log(hasError + "," + str);
 
// ======================================================
//                      13-masalla
// ======================================================

//  const products = [
//     { name: 'Laptop', price: 50000 },
//     { name: 'Qalam', price: 1000 },
//     { name: 'Monitor', price: 20000 },
//     { name: 'Daftar', price: 2000 }
//   ];
 
//   const expensiveNames = products
//   .filter(p => p.price > 10000)
//   .map(p => p.name );
// console.log(expensiveNames);

// ========================================================
//                      14-masalla
// ========================================================

//    const users = [
//      { id: 1, name: 'Ali' },
//      { id: 2, name: 'Bobur' }
//    ];
//    const articles = [
//      { id: 101, userId: 1, title: 'Dasturlash' },
//      { id: 102, userId: 2, title: 'Dizayn' },
//      { id: 103, userId: 1, title: 'Web' }
//    ];
//     const user = users.find(u => u.name === 'Ali');
//     const aliArticles = articles.filter(a => a.userId === user.id  );
//     console.log( aliArticles);
   
// =======================================================
//                      15-masalla
// =======================================================

  const students = [
    { name: 'Ali', grades: [85, 90, 78] },
    { name: 'Bobur', grades: [92, 88, 95] },
    { name: 'Guli', grades: [70, 65, 68] } 
];
  let studentAverages = [];

 students.forEach(student => {
    const sum = student.grades.reduce((acc, grade) => acc + grade, 0);
    const average = sum / student.grades.length;
    studentAverages.push({ name: student.name, average: average });  
});
 const topStudents = studentAverages
    .filter(s => s.average > 80) 
    .map(s => s.name);     
console.log(topStudents);


