import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Navbar from './src/components/Navbar';

import Calls from './src/screens/Calls';
import Chats from './src/screens/Chats';
import Updates from './src/screens/Updates';
import CameraScr from './src/screens/CameraScr';
import Groups from './src/screens/Groups';
import ChatList from './src/screens/ChatList';
import Profile from './src/screens/Profile';
import ZoomImage from './src/screens/ZoomImage';
import StartChat from './src/screens/StartChat';
import OwnerProfile from './src/screens/OwnerProfile';


const Stack =  createStackNavigator()
export default function App() {
  const[activeTab, setActiveTab] = useState("Chats")

  return(
<NavigationContainer>
  <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
  <Stack.Navigator
   screenOptions={{headerShown: false}}>

    <Stack.Screen name='ChatList' component={ChatList} />
      <Stack.Screen name='Chats' component={Chats} />
        <Stack.Screen name='Calls' component={Calls} />
          <Stack.Screen name='Updates' component={Updates} />
            <Stack.Screen name='Groups' component={Groups} />
              <Stack.Screen name='Camera' component={CameraScr} />
                    <Stack.Screen name='Profile' component={Profile} />
                       <Stack.Screen name='StartChat' component={StartChat} />
                    <Stack.Screen  name='ZoomImage' component={ZoomImage}
                    options={{headerShown: false}} />
                    <Stack.Screen name='OwnerProfile' component={OwnerProfile} />
                    
               
  </Stack.Navigator>
</NavigationContainer>
  );
}