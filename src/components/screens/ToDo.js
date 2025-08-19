import React, { useEffect, useState } from "react";
import "../../App.css";
import styled from "styled-components";

function ToDo() {
    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Buy 1 kg Tomato",
        },
        {
            id: 2,
            title: "Buy 2 kg Onion",
        },
        {
            id: 3,
            title: "Visit Friend",
        },
        {
            id: 4,
            title: "Clean House",
        },
    ]);
    const [completed, setCompleted] = useState([
        {
            id: 5,
            title: "Washing Clothes",
        },
        {
            id: 6,
            title: "Play Crickets",
        },
        {
            id: 7,
            title: "1 Km Walking",
        },
        {
            id: 8,
            title: "Do HomeWork",
        },
    ]);
    const [newTask, setNewTask] = useState("");
    const [itemCount, setItemCount] = useState(0);

    useEffect(()=>{
        setItemCount(tasks.length + completed.length);
    }, []);

    const deletTask = (id)=>{
        let new_list = tasks.filter((task)=> task.id !== id);
        setTasks(new_list);
    };
    const deletCompleted = (id)=>{
        let new_list = completed.filter((task)=> task.id !== id);
        console.log(new_list);
        
        setCompleted(new_list);
    };

    const completedTask = (id)=>{
        let current_tasks = tasks.find((task)=> task.id == id); 
        setCompleted([...completed, current_tasks]);

        let new_list = tasks.filter((task)=> task.id !== id);
        setTasks(new_list);
    }

    const revertTask = (id)=>{
        let current_tasks = completed.find((task)=> task.id == id);
        setTasks([...tasks, current_tasks]);

        let new_list = completed.filter((task)=> task.id !== id);
        setCompleted(new_list)
    }

    const renderTasks = () => {
        return tasks.map((task) => (
            <ListItem key={task.id}>
                <LeftContainer onClick={()=>completedTask(task.id)}>
                    <CheckContainer></CheckContainer>
                    <ItemContant>
                        {task.id}. {task.title}
                    </ItemContant>
                </LeftContainer>
                <ItemRightContainer>
                    <ActionButton onClick={()=>deletTask(task.id)}>
                        <ButtonImage
                            src={require("./assets/delete.svg").default}
                            alt="Delete"
                        />
                    </ActionButton>
                </ItemRightContainer>
            </ListItem>
        ));
    };

    const renderCompleted = () => {
        return completed.map((task) => (
            <ListItem key={task.id}>
                <LeftContainer>
                    <CheckContainerCompleted>
                        <TickImage
                            src={require("./assets/tick-green.svg").default}
                            alt="Tick"
                        />
                    </CheckContainerCompleted>
                    <ItemContantCompleted>
                        {task.id}. {task.title}
                    </ItemContantCompleted>
                </LeftContainer>
                <ItemRightContainer>
                    <ActionButton onClick={()=>revertTask(task.id)}>
                        <ButtonImage
                            src={require("./assets/revert.svg").default}
                            alt="Revert"
                        />
                    </ActionButton>
                    <ActionButton onClick={()=>deletCompleted(task.id)}>
                        <ButtonImage
                            src={require("./assets/delete.svg").default}
                            alt="Delete"
                        />
                    </ActionButton>
                </ItemRightContainer>
            </ListItem>
        ));
    };
    const addNewTask = (event)=>{
        event.preventDefault();
        if (newTask.trim() === ""){
            alert("Please enter a task before adding!");
            return;
        }
        let new_task = {
            id: itemCount + 1,
            title: newTask,
        };
        setTasks([...tasks, new_task]);
        setNewTask("");
        setItemCount((prev)=>prev + 1);
    };
    

    return (
        <Container>
            <Heading>Todo List</Heading>
            <ToDoContainer>
                <SubHeading>Things to be done</SubHeading>
                <ToDoList>{renderTasks()}</ToDoList>
            </ToDoContainer>
            <NewToDoForm>
                <FormInput
                    placeholder="Type New Task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <FormSubmitButton onClick={(e)=>addNewTask(e)}>Add New</FormSubmitButton>
            </NewToDoForm>
            <ToDoContainer>
                <SubHeading>Completed</SubHeading>
                <ToDoList>{renderCompleted()}</ToDoList>
            </ToDoContainer>
        </Container>
    );
    
}

export default ToDo;

const Container = styled.div`
    width: 60%;
    max-width: 1000px;
    padding: 40px 12%;
    margin: 0 auto;
    border-right: 2px solid #f5f5f5;
    border-left: 2px solid #f5f5f5;
    min-height: 100vh;
`;
const Heading = styled.h1`
    font-size: 38px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 30px;
`;
const ToDoContainer = styled.div``;
const SubHeading = styled.h3`
    font-size: 26px;
    color: #050241;
`;
const ToDoList = styled.ul``;
const ListItem = styled.li`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
`;
const LeftContainer = styled.div`
    display: flex;
    align-items: center;
`;
const CheckContainer = styled.span`
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid #050241;
    display: inline-bock;
    margin-right: 15px;
    cursor: pointer;
`;
const ItemContant = styled.span`
    cursor: pointer;
    font-size: 22px;
`;
const ItemRightContainer = styled.div``;
const ActionButton = styled.button`
    border: none;
    background: none;
    cursor: pointer;
    margin-right: 20px;
    outline: none;
    &:last-child {
        margin-right: 0;
    }
`;
const ButtonImage = styled.img`
    display: block;
    width: 16px;
`;
const NewToDoForm = styled.form`
    display: flex;
    margin-left: 40px;
    margin-right: 0px;
    position: relative;
    &::before {
        content: "";
        background-image: url(${require("./assets/plus.svg").default});
        width: 14px;
        height: 14px;
        display: block;
        position: absolute;
        left: 10px;
        top: 0;
        bottom: 0;
        margin: auto 0;
        z-index: 1;
    }
`;
const FormInput = styled.input`
    display: block;
    width: 100%;
    outline: none;
    border: 1px solid #c6c6c6;
    border-right: none;
    padding: 0 10px 0 35px;
    font-size: 18px;
`;
const FormSubmitButton = styled.button`
    padding: 10px 20px;
    white-space: nowrap;
    border: none;
    background: #050241;
    color: #fff;
    cursor: pointer;
    border-radius: 6px;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    font-size: 18px;
`;
const CheckContainerCompleted = styled(CheckContainer)`
    display: flex;
    align-items: center;
    justify-content: center;
    border-color: #06c692;
`;
const ItemContantCompleted = styled(ItemContant)`
    color: #06c692;
`;
const TickImage = styled.img``;
