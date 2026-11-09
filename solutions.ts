const multiplyValue = (value: number, multiplier: number = 2) => {
  return value * multiplier;
};




type Value = string | boolean | number;
const processInput = (value: Value) => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    if (value) {
      return `Active`;
    } else {
      return `Inactive`;
    }
  }
};





const formatCoordinate = (
  value: readonly [latitude: number, longitude: number, locationName: string],
) => {
  return `"Location: ${value[2]} (${value[0]}, ${value[1]})"`;
};







const concatenateArrays = <T>(...arrays: T[][]) => {
  return arrays.flat();
};





interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (course: Course[], minStudents: number) => {
  const findMinStudents = course.filter(
    (item) => item.students >= minStudents && item.isPublished,
  );

  return findMinStudents;
};



const pluckValues = <T, K extends keyof T>(items: T[], key: K) => {
  const find = items.map((item) => item[key]);
  console.log(find);
  return find;
};





class Employee {
  constructor(
    protected name: string,
    private baseSalary: number,
  ) {}

  getDetails() {
    return `"Employee: ${this.name}, Base Salary: ${this.baseSalary}"`;
  }
}

class Manager extends Employee {
  constructor(
    name: string,
    baseSalary: number,
    private department: string,
  ) {
    super(name, baseSalary);
  }

  getRoleInfo() {
    return `"Manager of ${this.department}: ${this.name}"`;
  }
}




const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
};