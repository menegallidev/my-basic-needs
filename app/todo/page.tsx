'use client'

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DateRangePicker } from "@/components/ui/date-picker-range";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { v4 as uuid } from "uuid";

export type taskT = {
    id: string,
    title: string,
    description: string,
    done: boolean,
}

export default function TodoPage() {
    const [data, setData] = useState<taskT[]>([])
    const [dateRangeValue, setDateRangeValue] = useState<DateRange | undefined>({
        from: new Date(),
        to: new Date()
    })

    //ADD FORM STATES
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [title, setTitle] = useState<string>("")
    const [description, setDescription] = useState<string>("")

    //FUNCTIONS

    const handleAddTask = () => {
        const task: taskT = {
            id: uuid(),
            title,
            description,
            done: false,
        }

        setData((prev) => [...prev, task])
        setTitle("")
        setDescription("")
        setIsOpen(false)
    }

    const setDateToday = () => {
        setDateRangeValue({ from: new Date, to: new Date() })
    }

    const changeCheckbox = (id: string) => {
        setData((prev) =>
            prev.map(task =>
                task.id === id ? { ...task, done: !task.done } : task
            ))
    }

    return (
        <Card className="w-[50%] m-auto mt-4 p-4">
            <div className="flex justify-between gap-4 mb-4">
                <div className="flex gap-2">
                    <DateRangePicker
                        value={dateRangeValue}
                        onChange={setDateRangeValue}
                    />
                    <Button onClick={setDateToday} variant="outline" >
                        Hoje
                    </Button>
                </div>

                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <form>
                        <DialogTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setIsOpen(true)}
                            >
                                <Plus />
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-lg">
                            <DialogHeader>
                                <DialogTitle>Adicionar Tarefa</DialogTitle>
                            </DialogHeader>

                            <FieldGroup>
                                <Field>
                                    <Label htmlFor="title">Título</Label>
                                    <Input
                                        id="title"
                                        name="title"
                                        defaultValue=""
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </Field>

                                <Field>
                                    <Label htmlFor="description">Descrição</Label>
                                    <Textarea
                                        id="description"
                                        name="description"
                                        defaultValue=""
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </Field>
                            </FieldGroup>

                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button
                                        variant="outline"
                                    >
                                        Cancelar
                                    </Button>
                                </DialogClose>
                                <Button
                                    onClick={handleAddTask}
                                >
                                    Salvar
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </form>
                </Dialog>
            </div>

            <hr />

            <div className="w-full flex flex-col gap-4 justify-center">
                {data.length > 0 ?
                    data.map((task: taskT) => (
                        <Item variant="outline" key={task.id}>
                            <ItemContent>
                                <ItemTitle className={`${!task.done ? '' : 'line-through'}`}>
                                    <Checkbox
                                        checked={task.done}
                                        onClick={() => changeCheckbox(task.id)}
                                    /> {task.title}
                                </ItemTitle>
                                <ItemDescription>
                                    {task.description}
                                </ItemDescription>
                            </ItemContent>
                            <ItemActions>
                                {!task.done ? (
                                    <Button variant="outline" size="sm">
                                        Editar
                                    </Button>
                                ) : (
                                    <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                                        Concluído
                                    </Badge>
                                )}
                            </ItemActions>
                        </Item>
                    )) : (
                        <div className="flex justify-center">
                            <Label>Adicione uma tarefa para começar a trabalhar!</Label>
                        </div>
                    )}

            </div>
        </Card >
    )
}