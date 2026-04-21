package com.example.StudentManagementBasic.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.StudentManagementBasic.Model.Student;
import com.example.StudentManagementBasic.Service.DatabaseServices;

@RestController
@RequestMapping("/api/students")
public class StudentDataRestController {

    @Autowired
    DatabaseServices databaseServices;

    @GetMapping
    public List<Student> getList(){
        return databaseServices.getAllStudent();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudent(@PathVariable Integer id) {
        Student student = databaseServices.findStudent(id);
        if (student == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(student);
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Integer id){
        databaseServices.deleteStudent(id);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Integer id , @RequestBody Student student) {
        Student updated = databaseServices.findStudent(id);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return  ResponseEntity.ok(databaseServices.updateStudent(id,student));
    }

}
