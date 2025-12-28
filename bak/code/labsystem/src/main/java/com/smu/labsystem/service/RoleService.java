package com.smu.labsystem.service;

import com.smu.labsystem.pojo.Role;

import java.util.List;

public interface RoleService {
    public List<Role> getRoleList();

    void updateRoleList(Role role);

    void deleteRoleList(Integer id);
}
