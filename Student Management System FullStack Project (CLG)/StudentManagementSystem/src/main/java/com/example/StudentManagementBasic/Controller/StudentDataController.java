package com.example.StudentManagementBasic.Controller;

import com.example.StudentManagementBasic.Model.Student;
import com.example.StudentManagementBasic.Service.DatabaseServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.view.RedirectView;

import javax.validation.Valid;

@Controller
public class StudentDataController {
    @Autowired
    DatabaseServices databaseServices;

    @GetMapping("/dashboard")
    public ModelAndView dashboardPage(){
        return  new ModelAndView("dashboard");
    }


    @GetMapping("/success")
    public ModelAndView successPage(){
        return new ModelAndView("success");
    }

    @GetMapping("/failed")
    public ModelAndView failurePage(){
        return new ModelAndView("failed");
    }


    // simple getting studentfrom
    @GetMapping("/create")
    public ModelAndView viewCreateForm(){
        return new ModelAndView("create", "student" , new Student());
    }

    // sending data from studentForm

    @PostMapping("/create")
    public ModelAndView createStudent(@Valid @ModelAttribute("student") Student student , BindingResult bindingResult){

        if(bindingResult.hasErrors()){
            return new ModelAndView("failed");
        }

        databaseServices.createStudent(student);

        return new ModelAndView(new RedirectView("/success"));

    }

    @GetMapping("/viewlist")
    public String viewListOfStudent(){
        return "viewlist";
    }

    @GetMapping("/viewStudentSearch")
    public String viewStudentPage(){
        return "viewStudentSearch";
    }

    @GetMapping("/viewStudent")
    public String viewStudent(){
        return "viewStudent";
    }

    @GetMapping("/update")
    public String updateStudent(){
        return "update";
    }

}
