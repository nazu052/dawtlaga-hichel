import { students } from "./students.js";

const getPassed = (list) => {
    return list
        .filter(({ score }) => score >= 60)
        .map(({ name, score }) => `${name} (${score})`);
};

// Шинэ оюутан нэмэхээс өмнөх үр дүн
console.log("Тэнцсэн оюутнууд:");
console.log(getPassed(students));


// Spread ашиглан шинэ массив үүсгэх
const newStudents = [
    ...students,
    { name: "Нараа", score: 78 }
];

// Шинэ массивын үр дүн
console.log("Шинэ массив:");
console.log(getPassed(newStudents));

// Анхны массив өөрчлөгдөөгүйг шалгах
console.log("Анхны массивын урт:", students.length);
console.log("Шинэ массивын урт:", newStudents.length);