import React from 'react'
import { Head, Form, router, Link } from '@inertiajs/react'
import { X } from 'lucide-react'

export default function Page({ tasks }) {
    const toggle = (task) => {
        router.put(`/tasks/${task.id}`, {
            completed_at: task.completed_at ? null : new Date().toISOString(),
        });
    };

    const total = tasks.length
    const completed = tasks.filter(task => task.completed_at).length
    const pending = total - completed 

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <Head title='TodoMVC' />
            
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-2">TODO MVC</h1>
                <p className="text-center text-gray-400 mb-8">Laravel + React Implementation</p>

                <div className="bg-black-800 rounded-lg p-6 border-2 border-gray-700">
                    <Form action="/tasks" method="post" className="mb-6">
                        <input
                            type="text"
                            name="task"
                            className="p-3 w-full bg-gray-900 text-white border-2 border-gray-600 rounded focus:border-blue-500 focus:outline-none"
                            placeholder="Add a new task..."
                        />
                    </Form>

                    <ul className="space-y-3 mb-6">
                        {tasks.map((task) => (
                            <li key={task.id} className="flex items-center gap-3 py-2">
                                <input 
                                    type="checkbox" 
                                    checked={!!task.completed_at}
                                    onChange={() => toggle(task)}
                                    className="w-6 h-6"
                                />
                                <span 
                                    className={`flex-1 text-lg ${task.completed_at ? 'line-through text-gray-500' : 'text-white'}`}
                                >
                                    {task.task}
                                </span>
                                <Link href={`/tasks/${task.id}`} method="delete" as="button">
                                    <button className='bg-red-600 hover:bg-red-700 rounded text-white p-2'>
                                        <X size={15} />
                                    </button>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="border-t-2 border-gray-700 pt-4 flex gap-6 text-gray-300">
                        <span>Completed {completed}</span>
                        <span>Pending {pending}</span>
                        <span>Total {total}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}