package com.sms.servlets;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;
import com.sms.utils.DBConnection;
import java.sql.*;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        PrintWriter out = response.getWriter();
        
        String email = request.getParameter("email");
        String password = request.getParameter("password");
        
        try {
            Connection conn = DBConnection.getConnection();
            String query = "SELECT * FROM users WHERE email = ? AND password = ?";
            PreparedStatement pstmt = conn.prepareStatement(query);
            pstmt.setString(1, email);
            pstmt.setString(2, password); // In production, use hashed passwords
            
            ResultSet rs = pstmt.executeQuery();
            
            if (rs.next()) {
                // Create session
                HttpSession session = request.getSession();
                session.setAttribute("userId", rs.getInt("id"));
                session.setAttribute("email", rs.getString("email"));
                session.setAttribute("role", rs.getString("role"));
                session.setMaxInactiveInterval(3600); // 1 hour
                
                // Set cookie
                Cookie userCookie = new Cookie("userId", String.valueOf(rs.getInt("id")));
                userCookie.setMaxAge(3600);
                response.addCookie(userCookie);
                
                out.println("{\"success\": true, \"message\": \"Login successful\", \"role\": \"" + rs.getString("role") + "\"}");
            } else {
                out.println("{\"success\": false, \"message\": \"Invalid credentials\"}");
            }
            
            rs.close();
            pstmt.close();
            conn.close();
            
        } catch (SQLException e) {
            out.println("{\"success\": false, \"message\": \"Database error: " + e.getMessage() + "\"}");
        }
    }
    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method not supported");
    }
}