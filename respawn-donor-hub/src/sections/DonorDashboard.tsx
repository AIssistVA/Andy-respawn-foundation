import React from 'react';
import { Box, Typography, Grid, Paper, LinearProgress, Avatar, List, ListItem, ListItemAvatar, ListItemText, Divider, Chip, Stack, Button } from '@mui/material';
import { TrendingUp, Group, AssignmentTurnedIn, EmojiEvents, Event, Notifications, CheckCircle, Star, CalendarToday, Assessment } from '@mui/icons-material';
import { teal, blue, grey } from '@mui/material/colors';
import { styled } from '@mui/material/styles';

const dashboardData = {
  totalRaisedYear: 45000,
  totalRaisedMonth: 8500,
  retentionRate: 89,
  avgDonation: 1200,
  topDonors: [
    { name: 'Dr. Sarah Johnson', amount: 5000 },
    { name: 'Mark Thompson', amount: 6000 },
    { name: 'KC Gaming Alliance', amount: 10000 },
    { name: 'Midwest Medical Foundation', amount: 15000 },
    { name: 'Jennifer Liu', amount: 1200 },
  ],
  recentDonations: [
    { name: 'Mark Thompson', amount: 500, date: '2024-06-10' },
    { name: 'Dr. Sarah Johnson', amount: 5000, date: '2024-06-09' },
    { name: 'KC Gaming Alliance', amount: 10000, date: '2024-06-08' },
    { name: 'Midwest Medical Foundation', amount: 15000, date: '2024-06-07' },
    { name: 'Jennifer Liu', amount: 1200, date: '2024-06-06' },
    { name: 'Sprint Center Foundation', amount: 8000, date: '2024-06-05' },
    { name: 'KC Chiefs Community Fund', amount: 12000, date: '2024-06-04' },
    { name: 'Hallmark Corporate Giving', amount: 6000, date: '2024-06-03' },
    { name: 'Kansas City Health Foundation', amount: 25000, date: '2024-06-02' },
    { name: 'Mark Thompson', amount: 500, date: '2024-06-01' },
  ],
  pendingFollowUps: [
    'Call Dr. Sarah Johnson (Major Donor)',
    'Send thank-you to KC Gaming Alliance',
    'Schedule meeting with Midwest Medical Foundation',
    'Email Jennifer Liu (Annual Donor)',
    'Confirm equipment delivery for Mark Thompson',
  ],
  activityFeed: [
    'Andy added new major donor prospect',
    'Andy scheduled cultivation meeting with Dr. Johnson',
    'Andy updated grant application for Kansas Health Foundation',
    'Andy logged a call with Mark Thompson',
  ],
  widgets: [
    { title: 'Adaptive Gaming Impact Fund', value: 25000, icon: <TrendingUp sx={{ color: teal[700] }} /> },
    { title: 'Hospital Partnership Donations', value: 18000, icon: <Group sx={{ color: blue[700] }} /> },
    { title: 'Equipment Sponsorship Tracker', value: 12000, icon: <AssignmentTurnedIn sx={{ color: teal[400] }} /> },
  ],
};

const WidgetPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderRadius: 12,
  boxShadow: theme.shadows[2],
}));

const DonorDashboard: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, color: blue[800], mb: 1 }}>
        Good morning, Andy - here's your fundraising overview
      </Typography>
      <Typography variant="subtitle1" sx={{ color: teal[700], mb: 2 }}>
        Welcome back, Andy!
      </Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
        {dashboardData.widgets.map((w) => (
          <WidgetPaper key={w.title}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {w.title}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: blue[800] }}>
                ${w.value.toLocaleString()}
              </Typography>
            </Box>
            {w.icon}
          </WidgetPaper>
        ))}
      </Stack>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Andy's Weekly Fundraising Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Raised This Year</Typography>
                <Typography variant="h5" sx={{ color: teal[700], fontWeight: 700 }}>${dashboardData.totalRaisedYear.toLocaleString()}</Typography>
                <LinearProgress variant="determinate" value={90} sx={{ height: 8, borderRadius: 5, mt: 1, background: blue[50] }} />
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Raised This Month</Typography>
                <Typography variant="h5" sx={{ color: blue[700], fontWeight: 700 }}>${dashboardData.totalRaisedMonth.toLocaleString()}</Typography>
                <LinearProgress variant="determinate" value={65} sx={{ height: 8, borderRadius: 5, mt: 1, background: blue[50] }} />
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Retention Rate</Typography>
                <Typography variant="h5" sx={{ color: teal[700], fontWeight: 700 }}>{dashboardData.retentionRate}%</Typography>
                <LinearProgress variant="determinate" value={dashboardData.retentionRate} sx={{ height: 8, borderRadius: 5, mt: 1, background: blue[50] }} />
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Avg. Donation</Typography>
                <Typography variant="h5" sx={{ color: blue[700], fontWeight: 700 }}>${dashboardData.avgDonation.toLocaleString()}</Typography>
                <LinearProgress variant="determinate" value={dashboardData.avgDonation / 2000 * 100} sx={{ height: 8, borderRadius: 5, mt: 1, background: blue[50] }} />
              </Grid>
            </Grid>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Top 5 Major Donors
            </Typography>
            <List>
              {dashboardData.topDonors.map((donor, idx) => (
                <ListItem key={donor.name}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: idx === 0 ? teal[700] : blue[700] }}>
                      <Star />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={donor.name}
                    secondary={`$${donor.amount.toLocaleString()}`}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Recent Donations
            </Typography>
            <List>
              {dashboardData.recentDonations.map((donation, idx) => (
                <ListItem key={idx} divider={idx < dashboardData.recentDonations.length - 1}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: teal[400] }}>
                      <CheckCircle />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={donation.name}
                    secondary={`$${donation.amount.toLocaleString()} on ${donation.date}`}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3, background: blue[50] }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Andy, you have 3 major donor follow-ups pending
            </Typography>
            <List>
              {dashboardData.pendingFollowUps.map((task, idx) => (
                <ListItem key={idx}>
                  <ListItemIcon>
                    <Notifications sx={{ color: teal[700] }} />
                  </ListItemIcon>
                  <ListItemText primary={task} />
                </ListItem>
              ))}
            </List>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Recent Activity
            </Typography>
            <List>
              {dashboardData.activityFeed.map((activity, idx) => (
                <ListItem key={idx}>
                  <ListItemIcon>
                    <Event sx={{ color: blue[700] }} />
                  </ListItemIcon>
                  <ListItemText primary={activity} />
                </ListItem>
              ))}
            </List>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3, background: teal[50] }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              Andy's Action Items for This Week
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <AssignmentTurnedIn sx={{ color: teal[700] }} />
                </ListItemIcon>
                <ListItemText primary="Send major gift proposal to Dr. Johnson" />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <AssignmentTurnedIn sx={{ color: teal[700] }} />
                </ListItemIcon>
                <ListItemText primary="Prepare board report for June" />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <AssignmentTurnedIn sx={{ color: teal[700] }} />
                </ListItemIcon>
                <ListItemText primary="Review grant compliance checklist" />
              </ListItem>
            </List>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
              CEO Dashboard View
            </Typography>
            <Button variant="outlined" color="primary" fullWidth sx={{ mt: 1 }}>
              Toggle CEO View
            </Button>
          </Paper>
        </Grid>
      </Grid>
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 3, borderRadius: 3, background: blue[50] }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: blue[800], mb: 1 }}>
            Custom Messaging
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="This system was designed specifically for ReSpawn Foundation's unique fundraising challenges" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="Andy, this donor management hub addresses the exact pain points you mentioned" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="Built to scale with ReSpawn Foundation's national expansion goals" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="Custom integration ready for your Zeffy donation platform" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="This custom system would save ReSpawn Foundation 20+ hours weekly" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="Automated donor stewardship increases retention by 40%" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Assessment sx={{ color: teal[700] }} />
              </ListItemIcon>
              <ListItemText primary="Never miss a grant deadline or major donor follow-up again" />
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Box>
  );
};

export default DonorDashboard;