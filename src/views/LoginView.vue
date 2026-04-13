<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = reactive({
	username: '',
	password: '',
});

const login = () => {
	if (!form.username || !form.password) {
		return;
	}
	localStorage.setItem('auth-token', 'demo-token');
	router.push('/home');
};
</script>

<template>
	<div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
		<el-card class="w-full max-w-md">
			<div class="text-center mb-6">
				<h2 class="text-2xl font-semibold text-slate-900">登录</h2>
				<p class="text-sm text-slate-500 mt-1">
					请输入用户名和密码以进入管理首页
				</p>
			</div>

			<el-form :model="form" label-width="80px" class="space-y-4">
				<el-form-item label="用户名">
					<el-input v-model="form.username" placeholder="请输入用户名" />
				</el-form-item>

				<el-form-item label="密码">
					<el-input
						type="password"
						v-model="form.password"
						placeholder="请输入密码"
					/>
				</el-form-item>

				<el-form-item>
					<el-button type="primary" class="w-full" @click="login"
						>登录</el-button
					>
				</el-form-item>
			</el-form>
		</el-card>
	</div>
</template>
