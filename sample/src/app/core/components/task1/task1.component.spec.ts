import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Comment } from './task1.component';
import { Task1Component } from './task1.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

fdescribe('Task1Component', () => {
  let component: Task1Component;
  let fixture: ComponentFixture<Task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatIconModule, FormsModule],
      declarations: [Task1Component]
    });
    fixture = TestBed.createComponent(Task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Comment', () => {
    it('should have the correct properties and initial values', () => {
      const comment = new Comment();
      expect(comment.text).toBeUndefined();
      expect(comment.replies).toEqual([]);
      expect(comment.showInput).toBe(false);
    });

    it('should update properties correctly', () => {
      const comment = new Comment();
      comment.text = 'This is a comment';
      comment.replies = [new Comment()];
      comment.showInput = true;
      expect(comment.text).toBe('This is a comment');
      expect(comment.replies.length).toBe(1);
      expect(comment.showInput).toBe(true);
    });
  });

  it('should call onReplay', () => {
    spyOn(console, 'log');
    const component = new Task1Component();
    const comment: Comment = { text: 'Comment', replies: [], showInput: false };
    component.display = [comment];
    component.onReplay(0);
    expect(comment.showInput).toBe(true);
    expect(console.log).toHaveBeenCalledWith('selectedComment: ', comment);
  });

  it('should submit a comment', () => {
    const component = new Task1Component();
    component.commentText = 'New comment';
    component.submitComment();
    expect(component.display.length).toBe(1);
    expect(component.display[0].text).toBe('New comment');
    expect(component.commentText).toBe('');
  });
  it('should submit a reply', () => {
    const parentComment: Comment = new Comment();
    parentComment.replies = [];
    component.replyText = 'This is a reply';
    component.submitReply(parentComment);
    expect(parentComment.replies.length).toBe(1);
    expect(parentComment.replies[0].text).toBe('This is a reply');
    expect(component.replyText).toBe('');
  });


});
