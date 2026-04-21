package com.example.StudentManagementBasic.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.StudentManagementBasic.Model.Student;
import com.example.StudentManagementBasic.Repository.StudentRepo;

@Service
public class DatabaseServices {
    @Autowired
    StudentRepo studentRepo;
    public void createStudent(Student student) {
        studentRepo.save(student);
    }

    public List<Student> getAllStudent() {
         return studentRepo.findAll();
    }

    public Student findStudent(Integer id) {
        return studentRepo.findById(id).orElse(null);
    }

    public void deleteStudent(Integer id) {
        studentRepo.deleteById(id);
    }

    public Student updateStudent(Integer id , Student s){

        Student tobeUpdated = findStudent(id);

        tobeUpdated.setAddress(s.getAddress());
        tobeUpdated.setAge(s.getAge());
        tobeUpdated.setEmail(s.getEmail());
        tobeUpdated.setAdditionalComment(s.getAdditionalComment());
        tobeUpdated.setContactNo(s.getContactNo());
        tobeUpdated.setGender(s.getGender());
         return studentRepo.save(tobeUpdated);
    }


}
