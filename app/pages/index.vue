<template>
  <div>
    <h1>测试接口用的页面</h1>
    <!-- setUser -->
    <div>
      <form @submit.prevent="submitForm">
        <input v-model="form.name" type="text" name="name" placeholder="name" />
        <input
          v-model="form.email"
          type="text"
          name="email"
          placeholder="email"
        />
        <input
          v-model="form.password"
          type="text"
          name="password"
          placeholder="password"
        />
        <button type="submit">提交</button>
      </form>
      <div v-if="message">{{ message }}</div>
      <br />
      <!-- 获取user信息 不带缓存版本 -->
      <div>
        <input
          v-model="queryName"
          type="text"
          placeholder="输入name查询用户信息"
        />
        <button @click="getUser">获取用户信息</button>
        <div v-if="userInfo">
          <div v-for="(value, key) in userInfo" :key="key">
            <strong>{{ key }}:</strong> {{ value }}
          </div>
        </div>
        <div v-if="userError" style="color: red">{{ userError }}</div>
      </div>
      <!-- 获取user信息 带缓存版本 -->
      <div>
        <input
          v-model="queryName1"
          type="text"
          placeholder="输入name查询用户信息"
        />
        <button @click="getUser1">获取用户信息(带缓存的版本)</button>
        <div v-if="userInfo1">
          <div v-for="(value, key) in userInfo1" :key="key">
            <strong>{{ key }}:</strong> {{ value }}
          </div>
        </div>
        <div v-if="userError1" style="color: red">{{ userError1 }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const form = ref({
  name: "",
  email: "",
  password: "",
});

const message = ref("");

async function submitForm() {
  try {
    const res = await fetch("/api/setUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form.value),
    });
    const data = await res.json();
    message.value = data.message || "提交成功";
  } catch (err) {
    message.value = "提交失败";
  }
}

// 获取用户信息相关
const queryName = ref("");
const userInfo = ref<Record<string, any> | null>(null);
const userError = ref("");

async function getUser() {
  userInfo.value = null;
  userError.value = "";
  if (!queryName.value) {
    userError.value = "请输入用户名";
    return;
  }
  try {
    const res = await fetch(
      `/api/getUser/${encodeURIComponent(queryName.value)}`
    );
    const data = await res.json();
    console.log("API response:", data);
    if (data && data.id) {
      userInfo.value = data;
    } else {
      userError.value = data.message || "未找到用户";
    }
  } catch (err) {
    console.error("Fetch error:", err);
    userError.value = "获取用户信息失败";
  }
}

const queryName1 = ref("");
const userInfo1 = ref<Record<string, any> | null>(null);
const userError1 = ref("");

async function getUser1() {
  userInfo1.value = null;
  userError1.value = "";
  if (!queryName1.value) {
    userError1.value = "请输入用户名";
    return;
  }
  try {
    const res = await fetch(
      `/api/getUserByCache/${encodeURIComponent(queryName1.value)}`
    );
    const data = await res.json();
    console.log("API response:", data);
    if (data && data.id) {
      userInfo1.value = data;
    } else {
      userError1.value = data.message || "未找到用户";
    }
  } catch (err) {
    console.error("Fetch error:", err);
    userError1.value = "获取用户信息失败";
  }
}
</script>

<style scoped></style>
