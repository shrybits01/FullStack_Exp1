package com.example.StudentManagementBasic.Model;


import javax.validation.Constraint;
import javax.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = AgeAnnotationLogic.class)
public @interface Age {
    String message() default "Age should be positive and less than 30!!";

    Class<?> []groups() default {};
    Class<? extends Payload> []payload() default{};
}
