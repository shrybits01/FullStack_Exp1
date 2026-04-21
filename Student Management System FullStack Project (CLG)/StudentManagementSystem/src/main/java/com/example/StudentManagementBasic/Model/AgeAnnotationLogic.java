package com.example.StudentManagementBasic.Model;

import javax.validation.ConstraintValidator;
import javax.validation.ConstraintValidatorContext;


public class AgeAnnotationLogic implements ConstraintValidator<Age,Integer> {

    @Override
    public boolean isValid(Integer age, ConstraintValidatorContext constraintValidatorContext) {
        return age>0 && age<30;
    }
}
