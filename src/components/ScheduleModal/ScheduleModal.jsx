import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './ScheduleModal.css';

const INITIAL_FORM_STATE = {
  title: '',
  owner: '가족',
  type: '일정',
  date: format(new Date(), 'yyyy-MM-dd'),
  time: '09:00',
  memo: '',
  status: '예정'
};

const TYPES = ['일정', '병원', '검사', '개인', '기타'];

export const ScheduleModal = ({ isOpen, onClose, selectedDate, editingSchedule = null, onAdd, onEdit, onRemove }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingSchedule) {
      // Legacy fallback mapping
      setFormData({
        title: editingSchedule.title || '',
        owner: editingSchedule.owner || (editingSchedule.category === 'mom' ? '엄마' : editingSchedule.category === 'dad' ? '아빠' : editingSchedule.category === 'baby' ? '아기' : '가족'),
        type: editingSchedule.type || '일정',
        date: editingSchedule.date || format(selectedDate || new Date(), 'yyyy-MM-dd'),
        time: editingSchedule.time || editingSchedule.startTime || '09:00',
        memo: editingSchedule.memo || editingSchedule.description || '',
        status: editingSchedule.status || '예정'
      });
    } else {
      setFormData({
        ...INITIAL_FORM_STATE,
        date: format(selectedDate || new Date(), 'yyyy-MM-dd'),
      });
    }
  }, [editingSchedule, selectedDate, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOwnerSelect = (owner) => setFormData(prev => ({ ...prev, owner }));
  const handleTypeSelect = (type) => setFormData(prev => ({ ...prev, type }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setIsSubmitting(true);
    try {
      if (editingSchedule?.id) {
        if(onEdit) await onEdit(editingSchedule.id, formData);
      } else {
        if(onAdd) await onAdd(formData);
      }
      onClose();
    } catch (err) {
      alert('일정 저장에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('정말 이 일정을 삭제하시겠습니까?')) {
      if(onRemove) await onRemove(editingSchedule.id);
      onClose();
    }
  };

  // Close when clicking empty overlay
  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') onClose();
  };

  return (
    <div className="modal-overlay fadeIn" onClick={handleOverlayClick}>
      <div className="modal-container glass-panel slideUp">
        <header className="modal-header">
          <h3>{editingSchedule ? '일정 수정 ✨' : '새로운 일정 추가 ✨'}</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </header>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>가족(Owner)</label>
            <div className="type-selector">
              <button type="button" className={`type-btn ${formData.owner === '엄마' ? 'mom active' : ''}`} onClick={() => handleOwnerSelect('엄마')}>엄마</button>
              <button type="button" className={`type-btn ${formData.owner === '아빠' ? 'dad active' : ''}`} onClick={() => handleOwnerSelect('아빠')}>아빠</button>
              <button type="button" className={`type-btn ${formData.owner === '아기' ? 'baby active' : ''}`} onClick={() => handleOwnerSelect('아기')}>아기</button>
              <button type="button" className={`type-btn ${formData.owner === '가족' ? 'family active' : ''}`} onClick={() => handleOwnerSelect('가족')}>가족</button>
            </div>
          </div>

          <div className="form-group">
            <label>일정 제목</label>
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="예: 영유아 검진, 결언기념일 저녁식사" 
              required 
              maxLength={50}
            />
          </div>

          <div className="form-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label>날짜</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>시간</label>
              <input type="time" name="time" value={formData.time} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>분류(Type)</label>
            <div className="type-chips">
              {TYPES.map(t => (
                <button 
                  key={t}
                  type="button" 
                  className={`chip-btn ${formData.type === t ? 'active' : ''}`}
                  onClick={() => handleTypeSelect(t)}
                >{t}</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>상세 메모</label>
            <textarea 
              name="memo" 
              value={formData.memo} 
              onChange={handleChange} 
              placeholder="일정에 대한 간단한 설명이나 메모 (선택사항)"
              rows={2}
            />
          </div>

          <footer className="modal-footer">
            {editingSchedule && (
              <button type="button" className="btn btn-danger hover-lift" onClick={handleDelete} disabled={isSubmitting}>
                삭제
              </button>
            )}
            <div className="footer-right">
              <button type="button" className="btn btn-secondary hover-lift" onClick={onClose} disabled={isSubmitting}>
                취소
              </button>
              <button type="submit" className="btn btn-primary hover-lift" disabled={isSubmitting}>
                {isSubmitting ? '저장 중...' : '저장하기'}
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
};
