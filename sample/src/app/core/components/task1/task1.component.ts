import { Component } from '@angular/core';


export class Comment {
  text!: string;
  replies: Comment[] = [];
  showInput: boolean = false;
}

@Component({
  selector: 'app-task1',
  templateUrl: './task1.component.html',
  styleUrls: ['./task1.component.scss']
})
export class Task1Component {
  today = new Date();
  commentText!: string;
  replyText!: string;
  display: Comment[] = [];
  show = false;

  ngOnInit(): void {
    //   setTimeout(() => {
    //     this.authService.activeBtn.next('commentt');
    //  })
  }
  submitComment() {
    if (this.commentText) {
      const comment = new Comment();
      comment.text = this.commentText;
      this.display.push(comment);
      this.commentText = '';
    }
  }
  onReplay(index: any) {
    // console.log(index);
    const selectedComment = this.display[index];
    console.log('selectedComment: ', selectedComment);
    selectedComment.showInput = !selectedComment.showInput;
  };

  submitReply(parentComment: Comment) {
    if (this.replyText) {
      const reply = new Comment();
      reply.text = this.replyText;
      parentComment.replies.push(reply);
      this.replyText = '';
    }
  }

}
