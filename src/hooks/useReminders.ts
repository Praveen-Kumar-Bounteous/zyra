import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { markReminderSent } from '../store/projectSlice';
import { toast } from 'sonner'; // Or your preferred toast library

export const useReminders = () => {
    const tasks = useSelector((state: RootState) => state.project.tasks);
    const dispatch = useDispatch();

    useEffect(() => {
        const checkDeadlines = () => {
            const now = new Date();

            tasks.forEach(task => {
                if (!task.dueDate || task.reminderSent) return;

                const dueTime = new Date(task.dueDate).getTime();
                
                // const diffInMinutes = Math.floor((dueTime - now.getTime()) / 60000);

                const diffInSeconds = Math.floor((dueTime - now.getTime()) / 1000);

                // If task is due in 15 minutes (between 14 and 15)
                // if (diffInMinutes === 15) {
                //     // Browser Notification
                //     if (Notification.permission === "granted") {
                //         new Notification(`Task Reminder: ${task.title}`, {
                //             body: `This task is due in 15 minutes!`,
                //         });
                //     }

                //     // App Toast
                //     toast.warning(`Reminder: ${task.title} is due in 15 mins!`,
                //         {
                //             duration: 10000 // 10 seconds
                //         }
                //     );

                //     dispatch(markReminderSent(task.id));
                // }


                if (diffInSeconds <= 30 && diffInSeconds > 0) {
                    // Browser Notification
                    if (Notification.permission === "granted") {
                        new Notification(`Task Reminder: ${task.title}`, {
                            body: `This task is due in 30 seconds!`,
                        });
                    }

                    // App Toast
                    toast.warning(`Reminder: ${task.title} is due in 15 mins!`,
                        {
                            duration: 10000 // 10 seconds
                        }
                    );

                    dispatch(markReminderSent(task.id));
                }
            });
        };

        // Request permission on mount
        if (Notification.permission !== "granted") {
            Notification.requestPermission();
        }

        const interval = setInterval(checkDeadlines, 30000); // Check every 30 seconds
        return () => clearInterval(interval);
    }, [tasks, dispatch]);
};