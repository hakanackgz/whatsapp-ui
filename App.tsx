import React from 'react'
import MainRouter from './src/router/mainRouter'
import { NavigationContainer } from '@react-navigation/native'


const App: React.FC= ({ navigation, route }) => {
  return (
  <NavigationContainer>
      <MainRouter/>
  </NavigationContainer>
  )
}


export default App
