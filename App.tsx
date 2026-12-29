  import React, {useState, useEffect} from 'react';
  import {SafeAreaProvider} from 'react-native-safe-area-context';
  import {NavigationContainer} from '@react-navigation/native';
  import {createNativeStackNavigator} from '@react-navigation/native-stack';

  import HomeScreen from './src/screens/HomeScreen';
  import LoginScreen from './src/screens/LoginScreen';
  import MyProjectsScreen from './src/screens/MyProjectsScreen';
  import MyAssignmentsScreen from './src/screens/MyAssignmentsScreen';
  import MyApprovalsScreen from './src/screens/MyApprovalsScreen';
  import ReportsScreen from './src/screens/ReportsScreen';

  import CreateRiskForm from './src/screens/CreateRiskForm';
  import CreateIssueForm from './src/screens/CreateIssueForm';
  import ProjectDetailsScreen from './src/screens/ProjectDetailsScreen';
  import NewProjectScreen from './src/screens/NewProjectScreen';
  import DeliverableDetailScreen from './src/screens/DeliverableDetailScreen'; 
  import {runMigrations} from './src/database/migrations';
  import {runApprovalDatabaseTest} from './src/database/testApproval';

  const Stack = createNativeStackNavigator();

  const App = () => {
   const [loggedInUserName, setLoggedInUserName] = useState('User');

      const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
      try {
        runMigrations();
        console.log('Database Ready');

        // TEMPORARY: Insert and retain sample approval
        runApprovalDatabaseTest(true);
      } catch (error) {
        console.error('Database Error:', error);
      }
    }, []);

    return (
      <SafeAreaProvider>
        {isLoggedIn ? (
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="Home"
              screenOptions={{headerShown: false}}>

             <Stack.Screen
  name="Home"
  component={HomeScreen}
  initialParams={{userName: loggedInUserName}}
/>
              <Stack.Screen
                name="MyProjects"
                component={MyProjectsScreen}
              />

              <Stack.Screen
                name="MyAssignments"
                component={MyAssignmentsScreen}
              />

              <Stack.Screen
                name="MyApprovals"
                component={MyApprovalsScreen}
              />

              <Stack.Screen
                name="Reports"
                component={ReportsScreen}
              />

              <Stack.Screen
                name="ProjectDetails"
                component={ProjectDetailsScreen}
              />

              <Stack.Screen
                name="NewProject"
                component={NewProjectScreen}
              />

              <Stack.Screen
                name="DeliverableDetail"
                component={DeliverableDetailScreen}
              />

              <Stack.Screen
                name="CreateRisk"
                component={CreateRiskForm}
              />

              <Stack.Screen  name="CreateIssue"  component={CreateIssueForm} />

            </Stack.Navigator>
          </NavigationContainer>
        ) : (
         <LoginScreen
  onLoginSuccess={(name: string) => {
    setLoggedInUserName(name);
    setIsLoggedIn(true);
  }}
/>
        )}
      </SafeAreaProvider>
    );
  };

  export default App;
