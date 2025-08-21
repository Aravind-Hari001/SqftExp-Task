import React, { useEffect, useState } from 'react';
import {
  Container,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Typography,
  Checkbox
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(`${API_URL}/todos`);
      setTodos(res.data);
    } catch (err) {
      console.error('Error fetching todos:', err);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!title.trim()) return;

    try {
      if (editingId) {
        await axios.put(`${API_URL}/todos/${editingId}`, {
          title,
          status: todos.find(todo => todo.id === editingId)?.status || false,
        });
        setEditingId(null);
      } else {
        await axios.post(`${API_URL}/todos`, { title });
      }

      setTitle('');
      fetchTodos();
    } catch (err) {
      console.error('Error saving todo:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  const handleEdit = (todo) => {
    setTitle(todo.title);
    setEditingId(todo.id);
  };

  const handleToggleCompleted = async (todo) => {
    try {
      await axios.put(`${API_URL}/todos/${todo.id}`, {
        title: todo.title,
        status: !todo.status,
      });
      fetchTodos();
    } catch (err) {
      console.error('Error toggling status:', err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        To-Do List
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          label="New Todo"
          variant="outlined"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Button variant="contained" onClick={handleAddOrUpdate}>
          {editingId ? 'Update' : 'Add'}
        </Button>
      </Box>

      <List>
        {todos.map((todo) => (
          <ListItem
            key={todo.id}
            secondaryAction={
              <>
                <IconButton edge="end" onClick={() => handleEdit(todo)}>
                  <EditIcon />
                </IconButton>
                <IconButton edge="end" onClick={() => handleDelete(todo.id)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
          >
            <Checkbox
              checked={todo.status}
              onChange={() => handleToggleCompleted(todo)}
            />
            <ListItemText
              primary={todo.title}
              sx={{
                textDecoration: todo.status ? 'line-through' : 'none',
                color: todo.status ? 'gray' : 'inherit',
              }}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;
