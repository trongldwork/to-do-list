import UserCard from "./components/molecules/UserCard"
import UserDetailDialog from "./components/molecules/UserDetailDialog"
import UserListView from "./components/organisms/UserListView"


function App() {


  return (<>
    <UserCard user={{id: 1, name: "Nguyễn Văn A", username: "nguyena", email: ""}} />
    <UserDetailDialog ></UserDetailDialog>
    <UserListView></UserListView>
    </>
  )
}

export default App
