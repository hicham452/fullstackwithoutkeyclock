import { Component, OnInit } from '@angular/core';
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';
import { DataSource } from 'devextreme/common/data';
import { CommandService } from '../../shared/services/command.service';

@Component({
  templateUrl: 'tasks.component.html',
  styleUrls: ['tasks.component.scss'],
  standalone: true,
  imports: [DxDataGridModule]
})

export class TasksComponent implements OnInit {
  dataSource: any;
  priority: any[];
  dataSource2 : DataSource;

  constructor(private commandService : CommandService) {
    this.dataSource = {
      store: {
        version: 2,
        type: 'odata',
        key: 'Task_ID',
        url: 'https://js.devexpress.com/Demos/DevAV/odata/Tasks'
      },
      expand: 'ResponsibleEmployee',
      select: [
        'Task_ID',
        'Task_Subject',
        'Task_Start_Date',
        'Task_Due_Date',
        'Task_Status',
        'Task_Priority',
        'Task_Completion',
        'ResponsibleEmployee/Employee_Full_Name'
      ]
    };
    this.priority = [
      { name: 'High', value: 4 },
      { name: 'Urgent', value: 3 },
      { name: 'Normal', value: 2 },
      { name: 'Low', value: 1 }
    ];
  }

  ngOnInit(): void {

    this.dataSource2 = new DataSource({
      key: 'id',
      load: () => new Promise((resolve, reject) => {
        this.commandService.getAllCommand().subscribe({
            next: (data) => resolve(data),
            error: ({message}) => reject(message)
          })
      }),
    })
    
  }

  
}
