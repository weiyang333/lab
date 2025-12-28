

<template>
    <div>
        <el-table :data="filterTableData" style="width: 100%">
            <el-table-column label="名称" width="180">
                <template #default="scope">
                        <el-link type="primary" @click="handleLocation(scope.row)">{{ scope.row.lab.title }}</el-link>
                </template>
            </el-table-column>

            <el-table-column label="预约人" width="180" v-admin>
                <template #header>
                    <el-input v-model="search" size="small" placeholder="请搜索" />
                </template>
                <template #default="scope">
                        <div>{{ scope.row.book_username }}</div>
                </template>
            </el-table-column>

             <el-table-column label="预约时间" width="180">
                <template #default="scope">
                       <el-tag style="height: 40px; line-height: 20px;">
                        {{moment(scope.row.book_time).format("YYYY-MM-DD") }}
                         <br/>
                       {{ class_method(scope.row.book_class) }}
                        </el-tag>
                </template>
            </el-table-column>

              <el-table-column label="预约状态" width="180">
                <template #default="scope">
                       <el-tag :type="Book_state_type[scope.row.book_state]">
                            {{Book_state_text[scope.row.book_state] }}
                        </el-tag>
                </template>
            </el-table-column>
           
             <el-table-column label="操作" v-teacher>
                <template #default="scope">
                    <el-popconfirm title="你确定要撤销吗?" @confirm="handleDelete(scope.row)"
                    confirm-button-text="确定" cancel-button-text="取消">
                        <template #reference>
                            <el-button size="small" type="danger" round> 撤销</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>


        <!-- //预览实验室 -->
         <el-dialog
        v-model="dialogVisible"
        title="实验室位置"
        :fullscreen="true"
        v-if="dialogVisible"
        >
        <LabMap :x="currentItem.x" :y="currentItem.y" :t="currentItem.title"></LabMap>
       
        </el-dialog>

    </div>
</template>

<script setup>
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import {ClassType,Book_state_text,Book_state_type,ADMIN,TEACHER} from '@/util/type';
import LabMap from '@/components/lab-manage/LabMap.vue';
import {useUserStore} from '../../store/useUserStore'
import moment from 'moment'

const search = ref('')
const tableData = ref([])
onMounted(()=> {
    getList()
})

const filterTableData = computed(()=>{
    return tableData.value.filter(item=> !search.value ||
      item.book_username.toLowerCase().includes(search.value.toLowerCase()))
})

const {user}  = useUserStore()
const getList = async ()=>{
    let res
    if(user.role.roleType=== ADMIN){
        res = await axios.get(`/adminapi/books`)
    }else{
         res = await axios.get(`/adminapi/books?book_username=${user.username}`)
    }
   
//    console.log(res.data);
   
   tableData.value = res.data

}

const class_method = (value)=>{
    return ClassType.find(item=>item.value=== value).label
}



//预览功能
const dialogVisible = ref(false)
const currentItem = ref({})
const handleLocation = (item)=> {
    dialogVisible.value = true
    currentItem.value = item.lab
}

const handleDelete = async({id})=>{
    await axios.delete(`/adminapi/books/${id}`)
    await getList()
}

const vTeacher = {
    mounted(el){
        // console.log(el);
        if(user.role.roleType!== TEACHER){
            el.remove()
        }
        
    }
}

const vAdmin = {
    mounted(el){
        // console.log(el);
        if(user.role.roleType!== ADMIN){
            el.remove()
        }
        
    }
}
</script>