import { useEffect, useState } from "react"
import type { Pagination, Todo } from "~/types"
import { useServer } from "~/hooks/use-server"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Button } from "~/components/ui/button"
import { AnimatePresence, motion } from "framer-motion"
import { PlayfulTodolist } from "~/components/animate-ui/components/community/playful-todolist"
import { useAuthStore } from "~/stores/auth"
import { useNavigate } from "react-router"

export default function TodoApp() {
    const { get, post, put, delete: del } = useServer()
    const [todos, setTodos] = useState<Todo[]>([])
    const [pagination, setPagination] = useState<Pagination<Todo> | null>(null)
    const [newTitle, setNewTitle] = useState("")
    const [newDesc, setNewDesc] = useState("")
    const { user } = useAuthStore()
    const to = useNavigate()
    const fetchTodos = async (page = 1) => {
        const res = await get<Pagination<Todo>>(`todos?page=${page}`, true)
        if (res?.success && res.data) {
            setTodos(res.data.data ?? [])
            setPagination(res.data)
        }
    }

    const addTodo = async () => {
        if (!newTitle.trim()) return
        const res = await post("todos", { title: newTitle, descriptions: newDesc })
        if (res.success) {
            setNewTitle("")
            setNewDesc("")
            fetchTodos(pagination?.current_page)
        }
    }

    const logout = async () => {
        const res = await del("auth/logout")
        if (res) {
            to("/login")            
        }

    }


    const changePage = (page: number) => fetchTodos(page)

    useEffect(() => {
        fetchTodos()
    }, [])

    return (
        <main className="flex justify-center p-6 bg-gray-50 min-h-screen">
            <div className="w-full max-w-2xl space-y-6">
                <Card className="bg-neutral-100">
                    <CardHeader className="flex justify-between">
                        <CardTitle>
                            Add Todo

                        </CardTitle>
                        <div className="text-right">
                            <div className="text-sm">
                                {user?.name}
                            </div>
                            <div className="text-xs">
                                {user.email}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex gap-2 ">
                        <Input
                            placeholder="Title"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                        />
                        <Input
                            placeholder="Description"
                            value={newDesc}
                            onChange={(e) => setNewDesc(e.target.value)}
                        />
                        <Button onClick={addTodo}>Add</Button>
                    </CardContent>
                </Card>

                <AnimatePresence>
                    {todos.length === 0 && (
                        <p className="text-center text-gray-500">No todos found</p>
                    )}
                    <PlayfulTodolist todos={todos} reset={fetchTodos} current_page={pagination?.current_page} />
                </AnimatePresence>

                {pagination && pagination.last_page > 1 && (
                    <div className="flex justify-center mt-6 space-x-2">
                        {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((p) => (
                            <Button
                                key={p}
                                variant={pagination.current_page === p ? "default" : "outline"}
                                size="sm"
                                onClick={() => changePage(p)}
                            >
                                {p}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
