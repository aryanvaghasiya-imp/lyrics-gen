import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Share2, Copy, Check, Plus } from 'lucide-react';

interface Comment {
  id: string;
  user: { name: string; avatar: string; color: string };
  text: string;
  timestamp: Date;
  lineIndex: number;
  resolved: boolean;
}

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  role: 'owner' | 'editor' | 'viewer';
  online: boolean;
}

interface CollaborationPanelProps {
  lyrics: any[];
  onLyricsUpdate: (lyrics: any[]) => void;
}

export const CollaborationPanel: React.FC<CollaborationPanelProps> = ({
  lyrics,
  onLyricsUpdate
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    { id: '1', name: 'You', avatar: '', role: 'owner', online: true },
    { id: '2', name: 'Alex Chen', avatar: '', role: 'editor', online: true },
    { id: '3', name: 'Sam Rivera', avatar: '', role: 'viewer', online: false }
  ]);
  const [shareLink, setShareLink] = useState('https://lyric-video.app/c/abc123');
  const [linkCopied, setLinkCopied] = useState(false);

  const addComment = () => {
    if (!newComment.trim() || selectedLine === null) return;

    const comment: Comment = {
      id: Date.now().toString(),
      user: { name: 'You', avatar: '', color: '#3B82F6' },
      text: newComment,
      timestamp: new Date(),
      lineIndex: selectedLine,
      resolved: false
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const toggleCommentResolved = (commentId: string) => {
    setComments(prev => prev.map(comment =>
      comment.id === commentId ? { ...comment, resolved: !comment.resolved } : comment
    ));
  };

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const getLineComments = (lineIndex: number) => {
    return comments.filter(comment => comment.lineIndex === lineIndex);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Project Sharing */}
      <Card className="p-6 lg:col-span-3">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-lg font-semibold">Project Collaboration</Label>
            <p className="text-muted-foreground text-sm">Invite team members to review and edit</p>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Share Project
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
          <Input value={shareLink} readOnly className="flex-1" />
          <Button onClick={copyShareLink} variant="secondary" className="flex items-center gap-2">
            {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {linkCopied ? 'Copied!' : 'Copy Link'}
          </Button>
        </div>

        <div className="mt-4">
          <Label className="text-sm font-medium">Team Members</Label>
          <div className="flex gap-2 mt-2">
            {collaborators.map(collab => (
              <div key={collab.id} className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1">
                <Avatar className="w-6 h-6">
                  <AvatarFallback className="text-xs" style={{ backgroundColor: collab.online ? '#10B981' : '#6B7280' }}>
                    {collab.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm">{collab.name}</span>
                <Badge variant="secondary" className="text-xs">
                  {collab.role}
                </Badge>
              </div>
            ))}
            <Button variant="outline" size="sm" className="rounded-full">
              <Plus className="w-4 h-4" />
              Invite
            </Button>
          </div>
        </div>
      </Card>

      {/* Comments Section */}
      <Card className="p-6 lg:col-span-2">
        <Label className="text-lg font-semibold">Comments & Feedback</Label>
        
        <div className="mt-4 space-y-4 max-h-96 overflow-y-auto">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No comments yet. Select a lyric line to add feedback.</p>
            </div>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className={`p-4 rounded-lg border ${comment.resolved ? 'bg-green-50 border-green-200' : 'bg-card border-border'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: comment.user.color }}
                    />
                    <span className="font-medium">{comment.user.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {comment.timestamp.toLocaleDateString()} at {comment.timestamp.toLocaleTimeString()}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      Line {comment.lineIndex + 1}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleCommentResolved(comment.id)}
                  >
                    {comment.resolved ? 'Reopen' : 'Resolve'}
                  </Button>
                </div>
                <p className="mt-2">{comment.text}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  "{lyrics[comment.lineIndex]?.text || 'Line deleted'}"
                </p>
              </div>
            ))
          )}
        </div>

        {selectedLine !== null && (
          <div className="mt-4 space-y-2">
            <Label>Add Comment for Line {selectedLine + 1}</Label>
            <div className="flex gap-2">
              <Input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add your feedback..."
                onKeyPress={(e) => e.key === 'Enter' && addComment()}
              />
              <Button onClick={addComment}>Post</Button>
            </div>
          </div>
        )}
      </Card>

      {/* Lyrics with Comments */}
      <Card className="p-6">
        <Label className="text-lg font-semibold">Lyrics Review</Label>
        <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
          {lyrics.map((line, index) => {
            const lineComments = getLineComments(index);
            return (
              <div
                key={index}
                className={`p-3 rounded-lg border cursor-pointer transition-all hover:bg-muted/50 ${
                  selectedLine === index ? 'bg-primary/10 border-primary' : 'border-border'
                }`}
                onClick={() => setSelectedLine(index)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-muted-foreground w-6">{index + 1}.</span>
                      <span className={lineComments.length > 0 ? 'font-medium' : ''}>
                        {line.text || <span className="text-muted-foreground italic">Empty line</span>}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground ml-8">{line.timing}s</span>
                  </div>
                  {lineComments.length > 0 && (
                    <Badge variant={lineComments.some(c => !c.resolved) ? "destructive" : "default"} className="text-xs">
                      {lineComments.filter(c => !c.resolved).length}/{lineComments.length}
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};