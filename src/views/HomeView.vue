<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const logout = () => {
	localStorage.removeItem('auth-token');
	router.push('/login');
};
</script>

<template>
	<div class="min-h-screen bg-slate-50 p-8">
		<div
			class="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
		>
			<div class="flex flex-col gap-6">
				<div>
					<h1 class="text-3xl font-semibold text-slate-900">首页</h1>
					<p class="mt-2 text-slate-600">
						欢迎进入管理系统，2222222222222您已登录成功。
					</p>
				</div>

				<div class="grid gap-4 sm:grid-cols-[1fr_auto] items-center">
					<div class="rounded-lg border border-slate-200 bg-slate-50 p-6">
						<p class="text-slate-700">
							这里是首页展示区域。你可以在这里继续扩展功能模块。
						</p>
					</div>

					<el-button type="warning" @click="logout">登出</el-button>
				</div>
			</div>
		</div>
	</div>
</template>
