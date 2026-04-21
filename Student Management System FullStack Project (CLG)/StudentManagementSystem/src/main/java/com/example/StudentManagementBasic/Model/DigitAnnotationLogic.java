package com.example.StudentManagementBasic.Model;

import javax.validation.ConstraintValidator;
import javax.validation.ConstraintValidatorContext;

public class DigitAnnotationLogic implements ConstraintValidator<Digits,Long> {

    @Override
    public boolean isValid(Long no, ConstraintValidatorContext constraintValidatorContext) {
        return no.toString().length()==10;
    }
}
