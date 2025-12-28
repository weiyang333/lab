package com.smu.labsystem;

import com.smu.labsystem.dao.*;
import com.smu.labsystem.pojo.Book;
import com.smu.labsystem.pojo.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import com.smu.labsystem.pojo.Lab;

import java.util.Date;

@SpringBootTest
class LabsystemApplicationTests {
    @Autowired
    private BookMapper bookMapper;
    @Test
    void contextLoads() {
        Book book = new Book();
        book.setBook_time(new Date("2025/06/13"));
        book.setLab_id(3);

        System.out.println(bookMapper.getBookList(book));
    }

}
