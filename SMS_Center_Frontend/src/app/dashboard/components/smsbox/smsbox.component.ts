import { Component, Input, OnInit } from '@angular/core';
import { SendSMS } from '../../models/send-sms';
import { UserApiService } from '../../services/user-api.service';
import { Dropdown } from '../../../models/dropdown';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { SendMessageModel } from '../../models/send-message-model';
import { LoggerService } from 'src/app/services/logger.service';
@Component({
  selector: '<app-smsbox>',
  templateUrl: './smsbox.component.html',
  styleUrls: ['./smsbox.component.css']
})

export class SMSBoxComponent implements OnInit {
  constructor(private apiService: UserApiService,
    private logger: LoggerService) {
    this.message = new SendSMS()
    this.answer = new SendSMS()
  }

  @Input() inputData!: SendMessageModel;

  public IsCollapse: boolean = false;
  public IsLoading: boolean = false;
  public FullScreen: boolean = false;
  public Hide: boolean = false;

  public characterCount: number = 0;
  public wordCount: number = 0;
  public pageCount: number = 0;
  public message: SendSMS;
  public answer: SendSMS;

  public dangerMessage?: string;
  public successMessage?: string;

  ngOnInit(): void {
  }

  public onSubmit() {
    try {
      this.IsLoading = true;
      this.apiService.postItem(new ApiRequestModel(`SmsReq`,this.message))
        .subscribe(
          result => {
            this.answer = result;
            this.successMessage = "ok!";
          },
          error => {
            this.dangerMessage = error.message;
            
            this.logger.addError(error,true);
          },
          () => {
            this.IsLoading = false;
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }

  }

  public changeText(event: Event) {
    console.log(event.target);
    const value = (event.target as any).value;
    this.characterCount = value.length;

    this.wordCount = value.split(' ').length - 1;
    if (value.split(' ').length == 1 && value.length > 0) {
      this.wordCount = 1;
    }
    this.pageCount = Math.floor(this.characterCount / 60) + 1;
  }

  public resetPage() {
    this.message = new SendSMS();
  }
}
