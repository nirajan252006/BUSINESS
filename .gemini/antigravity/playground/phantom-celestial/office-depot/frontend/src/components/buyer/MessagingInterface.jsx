import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  TextField,
  IconButton,
  Paper
} from '@mui/material';
import { Send, Store } from 'lucide-react';

const mockConversations = [
  { id: 1, seller: 'Tech Haven', avatar: 'TH', lastMessage: 'Yes, the MacBook is still available.', time: '10:30 AM', unread: true },
  { id: 2, seller: 'Vikram IT', avatar: 'V', lastMessage: 'I can do ₹62,000 for the Dell XPS.', time: 'Yesterday', unread: false },
  { id: 3, seller: 'Corporate Resell', avatar: 'CR', lastMessage: 'Battery cycle count is 142.', time: 'Mon', unread: false }
];

const mockChatHistory = [
  { id: 1, sender: 'me', text: 'Hi Tech Haven, is the MacBook Pro M3 Max still available?', time: '10:15 AM' },
  { id: 2, sender: 'seller', text: 'Hello Rahul! Yes, it is still available at our Padmanabhanagar store.', time: '10:28 AM' },
  { id: 3, sender: 'seller', text: 'Yes, the MacBook is still available.', time: '10:30 AM' }
];

const MessagingInterface = () => {
  const [activeChat, setActiveChat] = useState(mockConversations[0]);
  const [message, setMessage] = useState('');

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', height: 'calc(100vh - 140px)', display: 'flex' }}>
      <Grid container>
        
        {/* Chat List (Left Sidebar) */}
        <Grid item xs={12} md={4} sx={{ borderRight: '1px solid rgba(0,0,0,0.08)', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box p={2} borderBottom="1px solid rgba(0,0,0,0.08)" bgcolor="#f8fafc">
            <Typography variant="h6" fontWeight={700} color="primary.dark">Messages</Typography>
          </Box>
          <List sx={{ flexGrow: 1, overflowY: 'auto', p: 0 }}>
            {mockConversations.map((chat) => (
              <React.Fragment key={chat.id}>
                <ListItem 
                  button 
                  selected={activeChat.id === chat.id}
                  onClick={() => setActiveChat(chat)}
                  sx={{ 
                    '&.Mui-selected': { bgcolor: 'rgba(100, 255, 218, 0.1)' },
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.dark', fontWeight: 'bold' }}>
                      {chat.avatar}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={<Typography fontWeight={chat.unread ? 700 : 500}>{chat.seller}</Typography>}
                    secondary={<Typography variant="body2" color="text.secondary" noWrap sx={{ fontWeight: chat.unread ? 600 : 400 }}>{chat.lastMessage}</Typography>}
                  />
                  <Typography variant="caption" color="text.secondary">{chat.time}</Typography>
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))}
          </List>
        </Grid>

        {/* Chat Window (Right pane) */}
        <Grid item xs={12} md={8} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          
          {/* Chat Header */}
          <Box p={2} borderBottom="1px solid rgba(0,0,0,0.08)" display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.dark', fontWeight: 'bold' }}>{activeChat.avatar}</Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>{activeChat.seller}</Typography>
              <Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                <Store size={14} /> Verified Seller
              </Typography>
            </Box>
          </Box>

          {/* Chat Messages */}
          <Box sx={{ flexGrow: 1, p: 3, overflowY: 'auto', bgcolor: '#f4f7f6', display: 'flex', flexDirection: 'column', gap: 2 }}>
             {mockChatHistory.map((msg) => (
               <Box 
                 key={msg.id} 
                 sx={{ 
                   alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                   maxWidth: '70%'
                 }}
               >
                 <Paper 
                   elevation={0}
                   sx={{ 
                     p: 2, 
                     borderRadius: 2, 
                     bgcolor: msg.sender === 'me' ? 'primary.main' : 'white',
                     color: msg.sender === 'me' ? 'white' : 'text.primary',
                     borderBottomRightRadius: msg.sender === 'me' ? 0 : 8,
                     borderTopLeftRadius: msg.sender === 'me' ? 8 : 0,
                     boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                   }}
                 >
                   <Typography variant="body1">{msg.text}</Typography>
                 </Paper>
                 <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, textAlign: msg.sender === 'me' ? 'right' : 'left' }}>
                   {msg.time}
                 </Typography>
               </Box>
             ))}
          </Box>

          {/* Message Input */}
          <Box p={2} borderTop="1px solid rgba(0,0,0,0.08)" bgcolor="white">
             <Paper elevation={0} sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 8 }}>
                <TextField
                  fullWidth
                  placeholder="Type a message to the seller..."
                  variant="standard"
                  InputProps={{ disableUnderline: true, sx: { px: 2, py: 1 } }}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <IconButton color="primary" sx={{ p: '10px' }} onClick={() => setMessage('')}>
                  <Send size={20} />
                </IconButton>
             </Paper>
          </Box>

        </Grid>
      </Grid>
    </Card>
  );
};

export default MessagingInterface;
