import React, { useState } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem, Collection } from '../types';
import { Folder, PlayCircle, Globe, FileText, CheckCircle, FolderPlus, Plus, X, Bookmark } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
}

export const LibraryTab: React.FC<Props> = ({ onSelectItem }) => {
  const { vaultItems, collections, addManualCollection, toggleItemReadLater, user } = useRecall();
  const [libraryType, setLibraryType] = useState<'All' | 'video' | 'website' | 'text' | 'collections'>('All');
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  
  // Create collection modal state
  const [showAddCol, setShowAddCol] = useState(false);
  const [colName, setColName] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colColor, setColColor] = useState('#7B61FF');

  const accent = getAccentClasses(user.colorTheme);

  const colors = ['#7B61FF', '#00B4FF', '#00D26A', '#FF9500', '#FF4F9A', '#6B7280'];

  // Handle addition of a collection
  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim()) return;
    addManualCollection(colName.trim(), colDesc.trim(), colColor);
    setColName('');
    setColDesc('');
    setShowAddCol(false);
  };

  // Filter lists based on chosen category or collection
  const listItems = vaultItems.filter(item => {
    if (selectedCollectionId) {
      return item.collectionId === selectedCollectionId;
    }
    if (libraryType === 'All' || libraryType === 'collections') return true;
    return item.type === libraryType;
  });

  return (
    <div className="w-full space-y-4">
      {/* Title block */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold dark:text-zinc-50 text-zinc-900 font-display">
            {selectedCollectionId 
              ? collections.find(c => c.id === selectedCollectionId)?.name 
              : 'Knowledge vault'}
          </h2>
          <p className="text-xs dark:text-zinc-500 text-zinc-500 mt-0.5">
            {selectedCollectionId 
              ? `Displaying items grouped under this collection.` 
              : 'Review your complete digital storage vault catalog.'}
          </p>
        </div>

        {/* Clear active folder selection */}
        {selectedCollectionId && (
          <button
            onClick={() => setSelectedCollectionId(null)}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer text-zinc-500"
          >
            ← Back to Library
          </button>
        )}
      </div>

      {/* Categories header tabs (only show if not inside a folder) */}
      {!selectedCollectionId && (
        <div className="flex flex-wrap gap-1.5 border-b border-zinc-100 dark:border-zinc-850 pb-2">
          {([
            { id: 'All', label: 'All' },
            { id: 'video', label: 'Videos' },
            { id: 'website', label: 'Websites' },
            { id: 'text', label: 'Texts' },
            { id: 'collections', label: 'Collections' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setLibraryType(tab.id);
                setSelectedCollectionId(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                libraryType === tab.id
                  ? `${accent.text} bg-zinc-50 dark:bg-zinc-900 border border-current font-bold`
                  : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-80) dark:hover:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* 2 MAIN RENDERS: Collections list VS general Vault items list */}
      {libraryType === 'collections' && !selectedCollectionId ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Active folders</span>
            <button 
              onClick={() => setShowAddCol(true)}
              className={`text-xs font-bold flex items-center gap-1 ${accent.text} cursor-pointer`}
            >
              <FolderPlus className="w-4 h-4" /> Add Collection
            </button>
          </div>

          {/* Grid layout */}
          <div className="grid grid-cols-2 gap-3 pb-4">
            {collections.map((col) => {
              const accentForFolder = getAccentClasses(
                accent.accentHex === col.color ? user.colorTheme : 'purple'
              );

              return (
                <button
                  key={col.id}
                  onClick={() => setSelectedCollectionId(col.id)}
                  className="p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:-translate-y-[1px] transition-all text-left flex flex-col justify-between aspect-square group cursor-pointer"
                >
                  <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-100 dark:border-zinc-800 w-11 h-11 flex items-center justify-center shrink-0">
                    <Folder className="w-5 h-5 group-hover:scale-110 transition-transform" style={{ color: col.color }} />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xs font-bold dark:text-zinc-50 text-zinc-800 truncate leading-snug">{col.name}</h3>
                    <p className="text-[10px] text-zinc-450 dark:text-zinc-500 line-clamp-2 mt-0.5 leading-relaxed">{col.description || 'No description added.'}</p>
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 mt-2 block">
                      {col.itemCount} Item{col.itemCount !== 1 && 's'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {listItems.length > 0 ? (
            listItems.map((item) => {
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="w-full text-left p-3.5 rounded-2xl border border-zinc-150 dark:border-zinc-800 dark:bg-zinc-900/40 bg-white hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-all flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-zinc-100 border border-zinc-100 dark:border-zinc-800">
                      <img 
                        src={item.thumbnailUrl} 
                        alt="" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform" 
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold dark:text-zinc-150 text-zinc-800 line-clamp-1 leading-snug font-sans">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-zinc-400 font-semibold uppercase shrink-0">
                          {item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Web' : 'Text'}
                        </span>
                        {item.tags.length > 0 && (
                          <span className="text-[9px] dark:bg-zinc-800 bg-zinc-100 text-zinc-450 px-1.5 py-0.5 rounded uppercase font-medium truncate">
                            #{item.tags[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Visual actions: Bookmark + Completed checkbox */}
                  <div className="shrink-0 flex items-center pr-1.5 gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItemReadLater(item.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-amber-500 cursor-pointer"
                      title={item.readLater ? "Remove from Read Later" : "Save to Read Later"}
                    >
                      <Bookmark className={`w-4 h-4 ${item.readLater ? 'text-amber-500 fill-amber-500' : ''}`} />
                    </button>
                    {item.completed ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-zinc-200 dark:border-zinc-800" />
                    )}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="text-center py-12 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
              <Folder className="w-6 h-6 text-zinc-300 dark:text-zinc-750 mx-auto" strokeWidth={1.5} />
              <h4 className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mt-2">No Vault elements here</h4>
              <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Start capturing bookmarks or quick ideas to populate files.</p>
            </div>
          )}
        </div>
      )}

      {/* POPUP MODAL: Add New Collection */}
      {showAddCol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold dark:text-zinc-50 text-zinc-800 font-sans">New Brain Collection</h3>
              <button 
                onClick={() => setShowAddCol(false)}
                className="text-zinc-400 hover:text-zinc-650 cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <form onSubmit={handleCreateCollection} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Collection Name</label>
                <input
                  type="text"
                  required
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  placeholder="e.g. Design Systems, Machine Learning"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-850 dark:bg-zinc-950 bg-zinc-50 text-zinc-800 dark:text-zinc-100 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Description (Optional)</label>
                <textarea
                  value={colDesc}
                  onChange={(e) => setColDesc(e.target.value)}
                  placeholder="What is this collection for?"
                  rows={2}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-850 dark:bg-zinc-950 bg-zinc-50 text-zinc-800 dark:text-zinc-100 outline-none resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Folder Color Code</label>
                <div className="flex gap-2">
                  {colors.map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setColColor(color)}
                      className={`w-6 h-6 rounded-full border transition-all cursor-pointer ${
                        colColor === color ? 'ring-2 ring-offset-2 dark:ring-offset-zinc-900 ring-zinc-900 border-white' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-xs font-bold text-white shadow-md cursor-pointer ${accent.bg}`}
              >
                Register Collection
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
