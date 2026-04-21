package com.example.StudentManagementBasic.Model;


import javax.validation.Constraint;
import javax.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = DigitAnnotationLogic.class)
public @interface Digits {
    String message() default "Should be of 10 digit!!";
    Class<?> []groups() default {};
    Class<? extends Payload> []payload() default{};
}
