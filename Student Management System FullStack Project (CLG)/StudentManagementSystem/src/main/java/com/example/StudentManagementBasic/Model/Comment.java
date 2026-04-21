package com.example.StudentManagementBasic.Model;

import javax.validation.Payload;

public @interface Comment {

    String message() default "Details length should be less than 50 character  !!";

    Class<?> []groups() default {};
    Class<? extends Payload> []payload() default{};
}
