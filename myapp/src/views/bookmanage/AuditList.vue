

<template>
    <div>
        <el-table :data="filterTableData" style="width: 100%">
            <el-table-column label="名称" width="180">
                <template #default="scope">
                        <el-link type="primary" @click="handleLocation(scope.row)">{{ scope.row.lab.title }}</el-link>
                </template>
            </el-table-column>

            <el-table-column label="预约人" width="180" >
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
           
             <el-table-column label="操作" >
                <template #default="scope">
                    <el-popconfirm title="你确定要批准吗?" @confirm="handleUpdate(scope.row,APPROVE)"
                    confirm-button-text="确定" cancel-button-text="取消">
                        <template #reference>
                            <el-button  size="small" type="primary" round > 批准</el-button>
                        </template>
                    </el-popconfirm> 
                    <el-popconfirm title="你确定要驳回吗?" @confirm="handleUpdate(scope.row,REJECT)"
                    confirm-button-text="确定" cancel-button-text="取消">
                        <template #reference>
                            <el-button size="small" type="danger" round> 驳回</el-button>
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
import {ClassType,Book_state_text,Book_state_type,ADMIN,TEACHER,AUDIT,APPROVE,REJECT} from '@/util/type';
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
    res = await axios.get(`/adminapi/books?book_state=0`)
 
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




const handleUpdate = async({id},state)=>{
    await axios.put(`/adminapi/books/${id}`,{
        book_state:state
    })
    await getList()
}
</script>