"use client";

import React, { useState, useEffect } from 'react';

interface GroceryItem {
  id: string;
  name: string;
  category: string;
  purchased: boolean;
  fromInventory?: boolean;
}

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentQuantity: number;
  minQuantity: number;
  unit: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

interface Routine {
  id: string;
  name: string;
  time: string;
  days: string[];
  active: boolean;
}

type View = 'groceries' | 'tasks' | 'routines' | 'inventory';

export default function NotionOrganizer() {
  const [currentView, setCurrentView] = useState<View>('groceries');
  const [groceries, setGroceries] = useState<GroceryItem[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [newGroceryName, setNewGroceryName] = useState('');
  const [newGroceryCategory, setNewGroceryCategory] = useState('Frutas y Verduras');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newRoutineName, setNewRoutineName] = useState('');
  const [newRoutineTime, setNewRoutineTime] = useState('');
  const [newRoutineDays, setNewRoutineDays] = useState<string[]>([]);
  const [newInventoryName, setNewInventoryName] = useState('');
  const [newInventoryCategory, setNewInventoryCategory] = useState('Frutas y Verduras');
  const [newInventoryQuantity, setNewInventoryQuantity] = useState(1);
  const [newInventoryMinQuantity, setNewInventoryMinQuantity] = useState(1);
  const [newInventoryUnit, setNewInventoryUnit] = useState('unidades');

  useEffect(() => {
    const savedGroceries = localStorage.getItem('groceries');
    const savedTasks = localStorage.getItem('tasks');
    const savedRoutines = localStorage.getItem('routines');
    const savedInventory = localStorage.getItem('inventory');
    
    if (savedGroceries) setGroceries(JSON.parse(savedGroceries));
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedRoutines) setRoutines(JSON.parse(savedRoutines));
    if (savedInventory) setInventory(JSON.parse(savedInventory));
  }, []);

  useEffect(() => {
    localStorage.setItem('groceries', JSON.stringify(groceries));
  }, [groceries]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('routines', JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  const addGroceryItem = () => {
    if (newGroceryName.trim()) {
      const newItem: GroceryItem = {
        id: Date.now().toString(),
        name: newGroceryName,
        category: newGroceryCategory,
        purchased: false
      };
      setGroceries([...groceries, newItem]);
      setNewGroceryName('');
    }
  };

  const addInventoryItem = () => {
    if (newInventoryName.trim()) {
      const newItem: InventoryItem = {
        id: Date.now().toString(),
        name: newInventoryName,
        category: newInventoryCategory,
        currentQuantity: newInventoryQuantity,
        minQuantity: newInventoryMinQuantity,
        unit: newInventoryUnit
      };
      setInventory([...inventory, newItem]);
      setNewInventoryName('');
      setNewInventoryQuantity(1);
      setNewInventoryMinQuantity(1);
    }
  };

  const addToGroceryFromInventory = (item: InventoryItem) => {
    const existingItem = groceries.find(g => g.name === item.name && !g.purchased);
    if (!existingItem) {
      const newGroceryItem: GroceryItem = {
        id: Date.now().toString(),
        name: `${item.name} (${item.minQuantity} ${item.unit})`,
        category: item.category,
        purchased: false,
        fromInventory: true
      };
      setGroceries([...groceries, newGroceryItem]);
    }
  };

  const updateInventoryQuantity = (id: string, quantity: number) => {
    setInventory(inventory.map(item => 
      item.id === id ? { ...item, currentQuantity: Math.max(0, quantity) } : item
    ));
  };

  const deleteInventoryItem = (id: string) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const toggleGroceryItem = (id: string) => {
    setGroceries(groceries.map(item => 
      item.id === id ? { ...item, purchased: !item.purchased } : item
    ));
  };

  const deleteGroceryItem = (id: string) => {
    setGroceries(groceries.filter(item => item.id !== id));
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskTitle,
        description: newTaskDescription,
        status: 'pending',
        priority: newTaskPriority,
        dueDate: newTaskDueDate
      };
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
      setNewTaskDescription('');
      setNewTaskDueDate('');
    }
  };

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, status } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addRoutine = () => {
    if (newRoutineName.trim() && newRoutineTime && newRoutineDays.length > 0) {
      const newRoutine: Routine = {
        id: Date.now().toString(),
        name: newRoutineName,
        time: newRoutineTime,
        days: newRoutineDays,
        active: true
      };
      setRoutines([...routines, newRoutine]);
      setNewRoutineName('');
      setNewRoutineTime('');
      setNewRoutineDays([]);
    }
  };

  const toggleRoutine = (id: string) => {
    setRoutines(routines.map(routine => 
      routine.id === id ? { ...routine, active: !routine.active } : routine
    ));
  };

  const deleteRoutine = (id: string) => {
    setRoutines(routines.filter(routine => routine.id !== id));
  };

  const toggleDay = (day: string) => {
    setNewRoutineDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };

  const categories = ['Frutas y Verduras', 'Carnes', 'Lácteos', 'Panadería', 'Despensa', 'Limpieza', 'Otros'];
  const units = ['unidades', 'kg', 'g', 'litros', 'ml', 'paquetes', 'cajas'];
  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStockStatus = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage === 0) return { color: 'bg-red-500', text: 'Agotado', alert: true };
    if (percentage <= 50) return { color: 'bg-orange-500', text: 'Bajo', alert: true };
    if (percentage <= 100) return { color: 'bg-yellow-500', text: 'Restock', alert: true };
    return { color: 'bg-green-500', text: 'OK', alert: false };
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>📝</span> Mi Organizador
          </h1>
        </div>
        
        <nav className="space-y-2">
          <button
            onClick={() => setCurrentView('groceries')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
              currentView === 'groceries' 
                ? 'bg-blue-50 text-blue-600' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span>🛒</span> Compras
            {groceries.filter(g => !g.purchased).length > 0 && (
              <span className="ml-auto bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                {groceries.filter(g => !g.purchased).length}
              </span>
            )}
          </button>

          <button
            onClick={() => setCurrentView('inventory')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
              currentView === 'inventory' 
                ? 'bg-blue-50 text-blue-600' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span>📦</span> Inventario
            {inventory.filter(i => i.currentQuantity <= i.minQuantity).length > 0 && (
              <span className="ml-auto bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                {inventory.filter(i => i.currentQuantity <= i.minQuantity).length}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setCurrentView('tasks')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
              currentView === 'tasks' 
                ? 'bg-blue-50 text-blue-600' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span>✅</span> Tareas
            {tasks.filter(t => t.status !== 'completed').length > 0 && (
              <span className="ml-auto bg-gray-400 text-white text-xs px-2 py-1 rounded-full">
                {tasks.filter(t => t.status !== 'completed').length}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setCurrentView('routines')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
              currentView === 'routines' 
                ? 'bg-blue-50 text-blue-600' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span>🔄</span> Rutinas
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Groceries View */}
        {currentView === 'groceries' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Lista de Compras</h2>
            
            {/* Alert for low inventory items */}
            {inventory.filter(i => i.currentQuantity <= i.minQuantity).length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <p className="text-orange-800 font-medium mb-2">⚠️ Productos bajos en inventario:</p>
                <div className="flex flex-wrap gap-2">
                  {inventory
                    .filter(i => i.currentQuantity <= i.minQuantity)
                    .map(item => (
                      <button
                        key={item.id}
                        onClick={() => addToGroceryFromInventory(item)}
                        className="bg-white px-3 py-1 rounded-lg text-sm border border-orange-300 hover:bg-orange-100 transition-colors"
                      >
                        ➕ {item.name} ({item.currentQuantity}/{item.minQuantity} {item.unit})
                      </button>
                    ))}
                </div>
              </div>
            )}
            
            {/* Add new item */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Agregar producto..."
                  value={newGroceryName}
                  onChange={(e) => setNewGroceryName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addGroceryItem()}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={newGroceryCategory}
                  onChange={(e) => setNewGroceryCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <button
                  onClick={addGroceryItem}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Agregar
                </button>
              </div>
            </div>

            {/* Grocery items by category */}
            <div className="space-y-6">
              {categories.map(category => {
                const categoryItems = groceries.filter(item => item.category === category);
                if (categoryItems.length === 0) return null;
                
                return (
                  <div key={category} className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">{category}</h3>
                    <div className="space-y-2">
                      {categoryItems.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                          <input
                            type="checkbox"
                            checked={item.purchased}
                            onChange={() => toggleGroceryItem(item.id)}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                          />
                          <span className={`flex-1 ${item.purchased ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                            {item.name}
                            {item.fromInventory && (
                              <span className="ml-2 text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">📦 Inventario</span>
                            )}
                          </span>
                          <button
                            onClick={() => deleteGroceryItem(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Inventory View */}
        {currentView === 'inventory' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Inventario</h2>
            
            {/* Add new inventory item */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Nombre del producto..."
                    value={newInventoryName}
                    onChange={(e) => setNewInventoryName(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={newInventoryCategory}
                    onChange={(e) => setNewInventoryCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Cantidad:</label>
                    <input
                      type="number"
                      min="0"
                      value={newInventoryQuantity}
                      onChange={(e) => setNewInventoryQuantity(parseInt(e.target.value) || 0)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Mínimo:</label>
                    <input
                      type="number"
                      min="1"
                      value={newInventoryMinQuantity}
                      onChange={(e) => setNewInventoryMinQuantity(parseInt(e.target.value) || 1)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <select
                    value={newInventoryUnit}
                    onChange={(e) => setNewInventoryUnit(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {units.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                  <button
                    onClick={addInventoryItem}
                    className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Agregar al Inventario
                  </button>
                </div>
              </div>
            </div>

            {/* Inventory items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {inventory.map(item => {
                const status = getStockStatus(item.currentQuantity, item.minQuantity);
                return (
                  <div key={item.id} className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                      <button
                        onClick={() => deleteInventoryItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Stock actual:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateInventoryQuantity(item.id, item.currentQuantity - 1)}
                            className="w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-gray-600"
                          >
                            -
                          </button>
                          <span className="font-medium w-12 text-center">
                            {item.currentQuantity}
                          </span>
                          <button
                            onClick={() => updateInventoryQuantity(item.id, item.currentQuantity + 1)}
                            className="w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-gray-600"
                          >
                            +
                          </button>
                          <span className="text-sm text-gray-500">{item.unit}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Mínimo:</span>
                        <span className="text-sm font-medium">{item.minQuantity} {item.unit}</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${status.color}`}
                          style={{ width: `${Math.min(100, (item.currentQuantity / item.minQuantity) * 100)}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className={`text-xs px-2 py-1 rounded ${status.alert ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                          {status.text}
                        </span>
                        {status.alert && (
                          <button
                            onClick={() => addToGroceryFromInventory(item)}
                            className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                          >
                            🛒 Añadir a compras
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tasks View */}
        {currentView === 'tasks' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Tareas</h2>
            
            {/* Add new task */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Título de la tarea..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as Task['priority'])}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Baja</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta</option>
                  </select>
                  <input
                    type="date"
                    value={newTaskDueDate}
                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-4">
                  <textarea
                    placeholder="Descripción (opcional)..."
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={2}
                  />
                  <button
                    onClick={addTask}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Agregar Tarea
                  </button>
                </div>
              </div>
            </div>

            {/* Tasks list */}
            <div className="grid grid-cols-3 gap-6">
              {['pending', 'in-progress', 'completed'].map(status => (
                <div key={status} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 capitalize">
                    {status === 'pending' && '📋 Pendientes'}
                    {status === 'in-progress' && '🚀 En Progreso'}
                    {status === 'completed' && '✅ Completadas'}
                  </h3>
                  <div className="space-y-3">
                    {tasks
                      .filter(task => task.status === status)
                      .map(task => (
                        <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-800">{task.title}</h4>
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                          {task.description && (
                            <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                          )}
                          <div className="flex items-center gap-2 mb-3">
                            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                              {task.priority === 'high' && '🔴 Alta'}
                              {task.priority === 'medium' && '🟡 Media'}
                              {task.priority === 'low' && '🟢 Baja'}
                            </span>
                            {task.dueDate && (
                              <span className="text-xs text-gray-500">
                                📅 {new Date(task.dueDate).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          <div className="flex gap-2">
                            {status !== 'pending' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'pending')}
                                className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                              >
                                Pendiente
                              </button>
                            )}
                            {status !== 'in-progress' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'in-progress')}
                                className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                              >
                                En Progreso
                              </button>
                            )}
                            {status !== 'completed' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'completed')}
                                className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                              >
                                Completar
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Routines View */}
        {currentView === 'routines' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Rutinas Diarias</h2>
            
            {/* Add new routine */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Nombre de la rutina..."
                    value={newRoutineName}
                    onChange={(e) => setNewRoutineName(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="time"
                    value={newRoutineTime}
                    onChange={(e) => setNewRoutineTime(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">Días:</span>
                  <div className="flex gap-2">
                    {weekDays.map(day => (
                      <button
                        key={day}
                        onClick={() => toggleDay(day)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          newRoutineDays.includes(day)
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={addRoutine}
                    className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Agregar Rutina
                  </button>
                </div>
              </div>
            </div>

            {/* Routines list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {routines.map(routine => (
                <div key={routine.id} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{routine.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">⏰ {routine.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleRoutine(routine.id)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          routine.active
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {routine.active ? 'Activa' : 'Inactiva'}
                      </button>
                      <button
                        onClick={() => deleteRoutine(routine.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {weekDays.map(day => (
                      <span
                        key={day}
                        className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          routine.days.includes(day)
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-50 text-gray-400'
                        }`}
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}