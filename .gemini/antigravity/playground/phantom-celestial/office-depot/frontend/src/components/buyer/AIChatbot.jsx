import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  IconButton, 
  TextField, 
  Avatar, 
  Fade,
  List,
  ListItem
} from '@mui/material';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! I am your Office DEPOT AI Assistant. Need help finding a specific laptop or checking our Bangalore inventory?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');

    // Simulate AI response based on keywords
    setTimeout(() => {
      let reply = "I can certainly help with that! Let me check our latest verified seller listings in Bangalore.";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('macbook') || lowerInput.includes('apple')) {
        reply = "We have several excellent condition MacBooks available right now from verified sellers like Tech Haven. Should I filter the marketplace for M-series chips?";
      } else if (lowerInput.includes('price') || lowerInput.includes('cheap') || lowerInput.includes('budget')) {
        reply = "I can filter the marketplace to show the best laptops under ₹50,000. Our AI Price Estimator also ensures sellers list their laptops at fair market values!";
      } else if (lowerInput.includes('warranty') || lowerInput.includes('guarantee')) {
        reply = "All 'Verified Sellers' offer a minimum 7-day testing warranty, and laptops marked 'Excellent' undergo rigorous physical checks.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <Box position="fixed" bottom={30} right={30} zIndex={1000}>
          <IconButton 
            onClick={toggleChat}
            sx={{ 
              width: 64, 
              height: 64, 
              bgcolor: 'primary.main', 
              color: 'secondary.main',
              boxShadow: '0 8px 24px rgba(10, 25, 47, 0.2)',
              '&:hover': { bgcolor: 'primary.dark', transform: 'scale(1.05)' },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            <Bot size={32} />
          </IconButton>
        </Box>
      )}

      {/* Chat Window */}
      <Fade in={isOpen}>
        <Paper 
          elevation={6}
          sx={{
            position: 'fixed',
            bottom: 30,
            right: { xs: 15, sm: 30 },
            width: { xs: 'calc(100% - 30px)', sm: 380 },
            height: 500,
            display: isOpen ? 'flex' : 'none',
            flexDirection: 'column',
            borderRadius: 4,
            overflow: 'hidden',
            zIndex: 1000,
            boxShadow: '0 12px 36px rgba(0,0,0,0.15)'
          }}
        >
          {/* Header */}
          <Box display="flex" alignItems="center" justifyContent="space-between" bgcolor="primary.main" color="white" p={2}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.dark', width: 32, height: 32 }}>
                <Sparkles size={18} />
              </Avatar>
              <Box>
                <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>Office DEPOT AI</Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>Online • Buying Assistant</Typography>
              </Box>
            </Box>
            <IconButton size="small" onClick={toggleChat} sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              <X size={20} />
            </IconButton>
          </Box>

          {/* Messages Area */}
          <Box flexGrow={1} p={2} sx={{ overflowY: 'auto', bgcolor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="caption" align="center" color="text.secondary" display="block" my={1}>
              Today
            </Typography>
            {messages.map((msg, i) => (
              <Box 
                key={i} 
                alignSelf={msg.sender === 'user' ? 'flex-end' : 'flex-start'}
                maxWidth="85%"
              >
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 1.5, 
                    px: 2,
                    borderRadius: 3,
                    bgcolor: msg.sender === 'user' ? 'primary.main' : 'white',
                    color: msg.sender === 'user' ? 'white' : 'text.primary',
                    borderBottomRightRadius: msg.sender === 'user' ? 4 : 12,
                    borderTopLeftRadius: msg.sender === 'ai' ? 4 : 12,
                    border: msg.sender === 'ai' ? '1px solid rgba(0,0,0,0.08)' : 'none'
                  }}
                >
                  <Typography variant="body2" sx={{ lineHeight: 1.5 }}>{msg.text}</Typography>
                </Paper>
              </Box>
            ))}
            <div ref={messagesEndRef} />
          </Box>

          {/* Input Area */}
          <Box p={2} bgcolor="white" borderTop="1px solid rgba(0,0,0,0.08)">
            <Box display="flex" alignItems="center" gap={1} bgcolor="#f0f4f8" borderRadius={8} p={0.5} pl={2}>
              <TextField
                fullWidth
                placeholder="Ask me anything..."
                variant="standard"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                InputProps={{ disableUnderline: true, sx: { fontSize: 14 } }}
              />
              <IconButton 
                color="primary" 
                onClick={handleSend}
                disabled={!input.trim()}
                sx={{ 
                  bgcolor: input.trim() ? 'primary.main' : 'transparent', 
                  color: input.trim() ? 'white' : 'text.disabled',
                  '&:hover': { bgcolor: input.trim() ? 'primary.dark' : 'transparent' }
                }}
              >
                <Send size={18} />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Fade>
    </>
  );
};

export default AIChatbot;
