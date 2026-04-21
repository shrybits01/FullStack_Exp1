package com.example.StudentManagementBasic.Model;

import javax.validation.ConstraintValidator;
import javax.validation.ConstraintValidatorContext;

public class CommentAnnotationLogic implements ConstraintValidator<Comment,String> {

    @Override
    public boolean isValid(String s, ConstraintValidatorContext constraintValidatorContext) {
        return s.length()<50;
    }
}
