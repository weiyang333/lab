

<template>
    <div>
        <el-table :data="tableData" style="width: 100%" row-key="id">
            <el-table-column prop="title" label="权限名称" width="180" />
            <!-- 自定义 -->
             <el-table-column label="图标" width="180">
                <template #default="scope">
                    <div style="display: flex; align-items: center">
                    <el-icon size="20px">
                        <component :is="mapIcons[scope.row.icon]"></component>
                    </el-icon>
                    <span style="margin-left: 10px">{{ scope.row.date }}</span>
                    </div>
                </template>
            </el-table-column>

             <el-table-column label="操作">
                <template #default="scope">
                    <el-button size="small" round type="success" @click="handleUpdate(scope.row)">更新</el-button>
                    <el-popconfirm title="你确定要删除吗?" @confirm="handleDelete(scope.row)"
                    confirm-button-text="确定" cancel-button-text="取消">
                        <template #reference>
                            <el-button size="small" type="danger" round> 删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>

        <el-dialog
            v-model="dialogVisible"
            title="更新权限"
            >
            
             <el-form
                ref="updateFormRef"
                :model="updateForm"
                :rules="rules"
                label-width="80px"
                class="ruleForm">
                <el-form-item label="权限名称" prop="title">
                    <el-input v-model="updateForm.title" />
                </el-form-item>
            </el-form>

            <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleConfirm">
                更新
                </el-button>
            </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import {
  HomeFilled,
  User,
  Key,
  OfficeBuilding,
  UploadFilled,
  List

} from '@element-plus/icons-vue'

import axios from 'axios';
import { onMounted, ref,reactive } from 'vue';

const tableData = ref([])

onMounted(()=> {
    getList()
})

const getList = async ()=> {
    const res=  await axios.get("/adminapi/rights")
    // console.log(res);
    tableData.value = res.data
    
}

//更新对话框
const dialogVisible = ref(false)
const updateFormRef = ref()
const currentItem = ref()

const updateForm = reactive({
    title:""
})

const rules = reactive({
    title: [
    { required: true, message: '请输入权限名称', trigger: 'blur' },
  ]
})
const handleUpdate = (item)=> {
    dialogVisible.value = true
    updateForm.title = item.title
    currentItem.value = item
    console.log(item);
    
}

const handleConfirm = ()=> {
    updateFormRef.value.validate(async(valid) => {
    if (valid) {
        await axios.put(`/adminapi/rights/${currentItem.value.id}`,updateForm)
        dialogVisible.value = false
        await getList()
    } else {
      console.log('error submit!')
    }
  })

}

//删除
const handleDelete = async({id})=> {
    // console.log(id);
    await axios.delete(`/adminapi/rights/${id}`)
    await getList()
    
}

//图标映射
const mapIcons ={
    HomeFilled,
    User,
    Key,
    OfficeBuilding,
    UploadFilled,
    List
}
</script>