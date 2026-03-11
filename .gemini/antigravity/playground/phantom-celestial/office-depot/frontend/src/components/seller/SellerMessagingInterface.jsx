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
import { Send, User } from 'lucide-react';

const mockConversations = [
  { id: 1, buyer: 'Rahul Sharma', avatar: 'R', lastMessage: 'Yes, the MacBook is still available.', time: '10:30 AM', unread: false },
  { id: 2, buyer: 'Anita Desai', avatar: 'A', lastMessage: 'Can you provide more pictures of the screen?', time: 'Yesterday', unread: true },
  { id: 3, buyer: 'Karan Singhania', avatar: 'K', lastMessage: 'Is the price negotiable?', time: 'Mon', unread: false }
];

const mockChatHistory = [
  { id: 1, sender: 'buyer', text: 'Hi Tech Haven, is the MacBook Pro M3 Max still available?', time: '10:15 AM' },
  { id: 2, sender: 'me', text: 'Hello Rahul! Yes, it is still available at our Padmanabhanagar store.', time: '10:28 AM' },
  { id: 3, sender: 'me', text: 'Yes, the MacBook is still available.', time: '10:30 AM' }
];

const SellerMessagingInterface = () => {
  const [activeChat, setActiveChat] = useState(mockConversations[0]);
  const [message, setMessage] = useState('');

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', height: 'min(calc(100vh - 140px), 800px)', display: 'flex' }}>
      <Grid container>
        
        {/* Chat List (Left Sidebar) */}
        <Grid item xs={12} md={4} sx={{ borderRight: '1px solid rgba(0,0,0,0.08)', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box p={2} borderBottom="1px solid rgba(0,0,0,0.08)" bgcolor="#f8fafc">
            <Typography variant="h6" fontWeight={700} color="primary.dark">Buyer Inquiries</Typography>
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
                    <Avatar sx={{ bgcolor: 'primary.main', color: 'secondary.main', fontWeight: 'bold' }}>
                      {chat.avatar}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={<Typography fontWeight={chat.unread ? 700 : 500}>{chat.buyer}</Typography>}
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
            <Avatar sx={{ bgcolor: 'primary.main', color: 'secondary.main', fontWeight: 'bold' }}>{activeChat.avatar}</Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>{activeChat.buyer}</Typography>
              <Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                <User size={14} /> Potential Buyer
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
                  placeholder="Type a message to the buyer..."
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

export default SellerMessagingInterface;
